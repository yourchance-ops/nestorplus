using Microsoft.EntityFrameworkCore;
using System.Text.Json.Nodes;
using Yourchance.Game.API.Models;

namespace Yourchance.Game.API.Services.Game;

public partial class GameEngine
{
    private static class EventTypes
    {
        public const string Screen = "Game::Events::ScreenEvent";
        public const string Modal = "Game::Events::ModalEvent";
        public const string GameOver = "Game::Events::GameOverEvent";
        public const string Rent = "Game::Events::RentEvent";
        public const string Language = "Game::Events::LanguageEvent";
    }

    private async Task<IReadOnlyList<TriggerResult>> TriggerEvents(
        GameInstanceContext ctx, TriggerType type, JsonNode? data, CancellationToken ct)
    {
        var events = ctx.Instance.GameDefinition?.GameEvents
            ?? await _db.GameEvents.Where(e => e.GameDefinitionId == ctx.Instance.GameDefinitionId).ToListAsync(ct);

        var results = new List<TriggerResult>();
        foreach (var ev in events)
        {
            var result = await TriggerEvent(ctx, ev, type, ct);
            results.Add(result);
        }
        return results;
    }

    private async Task<TriggerResult> TriggerEvent(
        GameInstanceContext ctx, GameEvent gameEvent, TriggerType type, CancellationToken ct)
    {
        return gameEvent.Type switch
        {
            EventTypes.Screen => TriggerScreenEvent(),
            EventTypes.Modal => await TriggerModalEvent(ctx, gameEvent, type, ct),
            EventTypes.GameOver => await TriggerGameOverEvent(ctx, gameEvent, type, ct),
            EventTypes.Rent => await TriggerRentEvent(ctx, gameEvent, type, ct),
            EventTypes.Language => await TriggerLanguageEvent(ctx, gameEvent, type, ct),
            _ when gameEvent.Type?.StartsWith("Game::Events::Badges::") == true
                => await TriggerBadgeEvent(ctx, gameEvent, type, ct),
            _ => TriggerResult.None
        };
    }

    // ScreenEvent base — does nothing on trigger; handled via HandleEventInput
    private static TriggerResult TriggerScreenEvent() => TriggerResult.None;

    // ── ModalEvent ───────────────────────────────────────────────────────

    private async Task<TriggerResult> TriggerModalEvent(
        GameInstanceContext ctx, GameEvent gameEvent, TriggerType type, CancellationToken ct)
    {
        if (type != TriggerType.QuestionAnswered) return TriggerResult.None;
        await AddTriggeredEvent(ctx, gameEvent, ct);
        return TriggerResult.Interrupt;
    }

    // ── GameOverEvent ────────────────────────────────────────────────────

    private async Task<TriggerResult> TriggerGameOverEvent(
        GameInstanceContext ctx, GameEvent gameEvent, TriggerType type, CancellationToken ct)
    {
        bool triggered = false;

        if (type is TriggerType.QuestionAnswered or TriggerType.MonthBegan or TriggerType.GameEnding)
        {
            if (ctx.GetStatInt("happiness") < 0) triggered |= await AddTriggeredEventOnce(ctx, gameEvent, ct);
            if (ctx.GetStatInt("energy") < 0) triggered |= await AddTriggeredEventOnce(ctx, gameEvent, ct);
        }

        if (type is TriggerType.MonthBegan or TriggerType.GameEnding)
        {
            if (ctx.GetStatInt("savings") < 0) triggered |= await AddTriggeredEventOnce(ctx, gameEvent, ct);
        }

        return triggered ? TriggerResult.Interrupt : TriggerResult.None;
    }

    // ── RentEvent ────────────────────────────────────────────────────────

    private async Task<TriggerResult> TriggerRentEvent(
        GameInstanceContext ctx, GameEvent gameEvent, TriggerType type, CancellationToken ct)
    {
        if (type != TriggerType.MonthEnded) return TriggerResult.None;
        if (AlreadyTriggered(ctx, gameEvent)) return TriggerResult.None;

        int month = ctx.GetProperty("month_no")?.GetValue<int>() ?? 0;
        if (month != 8 || !ctx.GetStatBool("rentable_room")) return TriggerResult.None;

        await AddTriggeredEvent(ctx, gameEvent, ct);
        return TriggerResult.Interrupt;
    }

    // ── LanguageEvent ─────────────────────────────────────────────────────

    private async Task<TriggerResult> TriggerLanguageEvent(
        GameInstanceContext ctx, GameEvent gameEvent, TriggerType type, CancellationToken ct)
    {
        CheckLanguageEligibility(ctx);

        if (type != TriggerType.MonthEnded) return TriggerResult.None;
        if (AlreadyTriggered(ctx, gameEvent)) return TriggerResult.None;

        int month = ctx.GetProperty("month_no")?.GetValue<int>() ?? 0;
        int? receiveBonus = ctx.GetProperty("receive_bonus")?.GetValue<int?>();
        if (receiveBonus is null || month != receiveBonus) return TriggerResult.None;

        await AddTriggeredEvent(ctx, gameEvent, ct);

        // Increase the household income without reintroducing salary tax deductions.
        int currentIncome = ctx.GetStatArray("money")
            .OfType<JsonObject>()
            .Where(m => m["name"]?.GetValue<string>() == "work")
            .Sum(m => m["income"]?.GetValue<int>() ?? 0);
        ctx.FilterStatArray("money", m => m["name"]?.GetValue<string>() is not ("work" or "tax_expenses"));
        ctx.AppendToStatArray("money", new JsonObject { ["name"] = "work", ["income"] = currentIncome + 10000 });

        return TriggerResult.Interrupt;
    }

    private void CheckLanguageEligibility(GameInstanceContext ctx)
    {
        int language = ctx.GetStatInt("language");
        int month = ctx.GetProperty("month_no")?.GetValue<int>() ?? 0;
        var shouldReceive = ctx.GetProperty("receive_bonus");

        if (language == 3 && month < 7 && shouldReceive is null)
        {
            ctx.SetProperty("receive_bonus", month + 6);
        }
    }

    // ── HandleEventInput (player dismisses/interacts with triggered event) ─

    private async Task HandleEventInput(
        GameInstanceContext ctx, GameTriggeredEvent triggeredEvent, JsonObject input, CancellationToken ct)
    {
        var eventType = triggeredEvent.GameEvent.Type;

        switch (eventType)
        {
            case EventTypes.Modal:
                triggeredEvent.Active = false;
                triggeredEvent.UpdatedAt = DateTime.UtcNow;
                await ResumeAfterEvent(ctx, ct);
                break;

            case EventTypes.Rent:
                if (input["agree"]?.GetValue<bool>() == true)
                    ctx.AppendToStatArray("money", new JsonObject { ["name"] = "rentable_room", ["income"] = 3000 });
                triggeredEvent.Active = false;
                triggeredEvent.UpdatedAt = DateTime.UtcNow;
                await ResumeAfterEvent(ctx, ct);
                break;

            default:
                // ScreenEvent (including GameOver, Language, all badges): dismiss and resume
                triggeredEvent.Active = false;
                triggeredEvent.UpdatedAt = DateTime.UtcNow;
                await ResumeAfterEvent(ctx, ct);
                break;
        }
    }

    private async Task ResumeAfterEvent(GameInstanceContext ctx, CancellationToken ct)
    {
        // Check the in-memory navigation collection, not the database: the event we
        // just dismissed has Active=false in memory but is only persisted by the
        // SaveChangesAsync at the end of HandleInput. Querying the DB here would still
        // see it as active and skip the resume.
        var stillActive = ctx.Instance.GameTriggeredEvents.Any(te => te.Active == true);

        if (!stillActive)
            await ResumeNode(ctx, ct);
    }

    // ── helpers ───────────────────────────────────────────────────────────

    private bool AlreadyTriggered(GameInstanceContext ctx, GameEvent gameEvent)
        => ctx.Instance.GameTriggeredEvents.Any(te => te.GameEventId == gameEvent.Id);

    private async Task AddTriggeredEvent(GameInstanceContext ctx, GameEvent gameEvent, CancellationToken ct, JsonObject? props = null)
    {
        var te = new GameTriggeredEvent
        {
            GameInstanceId = ctx.Instance.Id,
            GameEventId = gameEvent.Id,
            Active = true,
            Properties = props?.ToJsonString() ?? "{}",
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };
        _db.GameTriggeredEvents.Add(te);
        ctx.Instance.GameTriggeredEvents.Add(te);
    }

    // Returns true if it was added (false if already existed)
    private async Task<bool> AddTriggeredEventOnce(GameInstanceContext ctx, GameEvent gameEvent, CancellationToken ct)
    {
        if (AlreadyTriggered(ctx, gameEvent)) return false;
        await AddTriggeredEvent(ctx, gameEvent, ct);
        return true;
    }
}
