using Microsoft.EntityFrameworkCore;
using System.Text.Json.Nodes;
using Yourchance.Game.API.Models;

namespace Yourchance.Game.API.Services.Game;

public partial class GameEngine
{
    private async Task<TriggerResult> TriggerBadgeEvent(
        GameInstanceContext ctx, GameEvent gameEvent, TriggerType type, CancellationToken ct)
    {
        return gameEvent.Type switch
        {
            "Game::Events::Badges::ZivotNaHrane" => await BadgeZivotNaHrane(ctx, gameEvent, ct),
            "Game::Events::Badges::TichaDomacnost" => await BadgeTichaDomacnost(ctx, gameEvent, ct),
            "Game::Events::Badges::ListokDoStrednejTriedy" => await BadgeListokDoStrednejTriedy(ctx, gameEvent, type, ct),
            "Game::Events::Badges::NenechasSaNapalit" => await BadgeNenechasSaNapalit(ctx, gameEvent, type, ct),
            "Game::Events::Badges::ZenovyMnich" => await BadgeZenovyMnich(ctx, gameEvent, type, ct),
            "Game::Events::Badges::ZdraveTeloZdravyDuch" => await BadgeZdraveTeloZdravyDuch(ctx, gameEvent, ct),
            "Game::Events::Badges::Vyhorenie" => await BadgeVyhorenie(ctx, gameEvent, ct),
            "Game::Events::Badges::ZelenaPlaneta" => await BadgeZelenaPlaneta(ctx, gameEvent, ct),
            "Game::Events::Badges::RodinaJeZaklad" => await BadgeRodinaJeZaklad(ctx, gameEvent, type, ct),
            "Game::Events::Badges::PracaNaPrvomMieste" => await BadgePracaNaPrvomMieste(ctx, gameEvent, ct),
            "Game::Events::Badges::Salmonela" => await BadgeSalmonela(ctx, gameEvent, ct),
            "Game::Events::Badges::KnihaPlnaSpomienok" => await BadgeKnihaPlnaSpomienok(ctx, gameEvent, ct),
            _ => TriggerResult.None
        };
    }

    // helper: add badge if condition met (deduplication enforced)
    private async Task<TriggerResult> TryAddBadge(
        GameInstanceContext ctx, GameEvent gameEvent, bool condition,
        Action<GameInstanceContext>? applyStats, CancellationToken ct)
    {
        if (AlreadyTriggered(ctx, gameEvent)) return TriggerResult.None;
        if (!condition) return TriggerResult.None;

        await AddTriggeredEvent(ctx, gameEvent, ct);
        applyStats?.Invoke(ctx);
        return TriggerResult.Interrupt;
    }

    // ── ZivotNaHrane: savings ≤ 100 → happiness-20, energy-10 ───────────

    private Task<TriggerResult> BadgeZivotNaHrane(GameInstanceContext ctx, GameEvent ev, CancellationToken ct)
        => TryAddBadge(ctx, ev, ctx.GetStatInt("savings") <= 100,
            c => { c.SetStatInt("happiness", c.GetStatInt("happiness") - 20); c.SetStatInt("energy", c.GetStatInt("energy") - 10); },
            ct);

    // ── TichaDomacnost: happiness < 40 → energy-10 ───────────────────────

    private Task<TriggerResult> BadgeTichaDomacnost(GameInstanceContext ctx, GameEvent ev, CancellationToken ct)
        => TryAddBadge(ctx, ev, ctx.GetStatInt("happiness") < 40,
            c => c.SetStatInt("energy", c.GetStatInt("energy") - 10),
            ct);

    // ── ListokDoStrednejTriedy: game_ending, savings ≥ 100000 ───────────

    private Task<TriggerResult> BadgeListokDoStrednejTriedy(GameInstanceContext ctx, GameEvent ev, TriggerType type, CancellationToken ct)
    {
        if (type != TriggerType.GameEnding) return Task.FromResult(TriggerResult.None);
        return TryAddBadge(ctx, ev, ctx.GetStatInt("savings") >= 100000, null, ct);
    }

    // ── NenechasSaNapalit: game_ending, ≥12 positive DND answers ────────

    private async Task<TriggerResult> BadgeNenechasSaNapalit(GameInstanceContext ctx, GameEvent ev, TriggerType type, CancellationToken ct)
    {
        if (type != TriggerType.GameEnding) return TriggerResult.None;
        if (AlreadyTriggered(ctx, ev)) return TriggerResult.None;

        int count = await _db.GameAnswers
            .Where(a => a.GameInstanceId == ctx.Instance.Id
                && a.KnowledgeQuestion.Type == "Knowledge::Questions::DndQuestion"
                && EF.Functions.JsonContains(a.Properties!, "{\"outcome\":{\"type\":\"positive\"}}"))
            .CountAsync(ct);

        return await TryAddBadge(ctx, ev, count >= 12, null, ct);
    }

    // ── ZenovyMnich: game_ending, energy > 70 ────────────────────────────

    private Task<TriggerResult> BadgeZenovyMnich(GameInstanceContext ctx, GameEvent ev, TriggerType type, CancellationToken ct)
    {
        if (type != TriggerType.GameEnding) return Task.FromResult(TriggerResult.None);
        return TryAddBadge(ctx, ev, ctx.GetStatInt("energy") > 70, null, ct);
    }

    // ── ZdraveTeloZdravyDuch: ≥8 answers with option 1000001 → hap+10, energy+10

    private async Task<TriggerResult> BadgeZdraveTeloZdravyDuch(GameInstanceContext ctx, GameEvent ev, CancellationToken ct)
    {
        if (AlreadyTriggered(ctx, ev)) return TriggerResult.None;
        int count = await _db.GameAnswers
            .CountAsync(a => a.GameInstanceId == ctx.Instance.Id && a.KnowledgeQuestionOptionId == 1000001, ct);
        return await TryAddBadge(ctx, ev, count >= 8,
            c => { c.SetStatInt("happiness", c.GetStatInt("happiness") + 10); c.SetStatInt("energy", c.GetStatInt("energy") + 10); },
            ct);
    }

    // ── Vyhorenie: energy < 30 ────────────────────────────────────────────

    private Task<TriggerResult> BadgeVyhorenie(GameInstanceContext ctx, GameEvent ev, CancellationToken ct)
        => TryAddBadge(ctx, ev, ctx.GetStatInt("energy") < 30, null, ct);

    // ── ZelenaPlaneta: badge_green_planet ≥ 5 → happiness+20 ─────────────

    private Task<TriggerResult> BadgeZelenaPlaneta(GameInstanceContext ctx, GameEvent ev, CancellationToken ct)
        => TryAddBadge(ctx, ev, ctx.GetStatInt("badge_green_planet") >= 5,
            c => c.SetStatInt("happiness", c.GetStatInt("happiness") + 20),
            ct);

    // ── RodinaJeZaklad: game_ending, happiness > 70 ──────────────────────

    private Task<TriggerResult> BadgeRodinaJeZaklad(GameInstanceContext ctx, GameEvent ev, TriggerType type, CancellationToken ct)
    {
        if (type != TriggerType.GameEnding) return Task.FromResult(TriggerResult.None);
        return TryAddBadge(ctx, ev, ctx.GetStatInt("happiness") > 70, null, ct);
    }

    // ── PracaNaPrvomMieste: badge_work_comes_first ≥ 2 → happiness-10 ───

    private Task<TriggerResult> BadgePracaNaPrvomMieste(GameInstanceContext ctx, GameEvent ev, CancellationToken ct)
        => TryAddBadge(ctx, ev, ctx.GetStatInt("badge_work_comes_first") >= 2,
            c => c.SetStatInt("happiness", c.GetStatInt("happiness") - 10),
            ct);

    // ── Salmonela: ≥4 answers with option 1000003 → hap-10, energy-20 ───

    private async Task<TriggerResult> BadgeSalmonela(GameInstanceContext ctx, GameEvent ev, CancellationToken ct)
    {
        if (AlreadyTriggered(ctx, ev)) return TriggerResult.None;
        int count = await _db.GameAnswers
            .CountAsync(a => a.GameInstanceId == ctx.Instance.Id && a.KnowledgeQuestionOptionId == 1000003, ct);
        return await TryAddBadge(ctx, ev, count >= 4,
            c => { c.SetStatInt("happiness", c.GetStatInt("happiness") - 10); c.SetStatInt("energy", c.GetStatInt("energy") - 20); },
            ct);
    }

    // ── KnihaPlnaSpomienok: ≥5 answers with option 1000201 → hap+10, energy+20

    private async Task<TriggerResult> BadgeKnihaPlnaSpomienok(GameInstanceContext ctx, GameEvent ev, CancellationToken ct)
    {
        if (AlreadyTriggered(ctx, ev)) return TriggerResult.None;
        int count = await _db.GameAnswers
            .CountAsync(a => a.GameInstanceId == ctx.Instance.Id && a.KnowledgeQuestionOptionId == 1000201, ct);
        return await TryAddBadge(ctx, ev, count >= 5,
            c => { c.SetStatInt("happiness", c.GetStatInt("happiness") + 10); c.SetStatInt("energy", c.GetStatInt("energy") + 20); },
            ct);
    }
}
