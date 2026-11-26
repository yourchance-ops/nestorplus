using Microsoft.EntityFrameworkCore;
using System.Text.Json.Nodes;
using Yourchance.Game.API.Models;

namespace Yourchance.Game.API.Services.Game;

public partial class GameEngine
{
    private async Task DoTransition(GameInstanceContext ctx, GameNode fromNode, GameTransition transition, CancellationToken ct)
    {
        await NodeExit(ctx, fromNode, transition, ct);

        var results = await TriggerEvents(ctx, TriggerType.Transition, null, ct);

        if (results.Any(r => r == TriggerResult.Interrupt))
            PauseNode(ctx, new JsonObject { ["state"] = "transition", ["transition_id"] = transition.Id });
        else
            await FinishTransition(ctx, transition, ct);
    }

    private async Task FinishTransition(GameInstanceContext ctx, GameTransition transition, CancellationToken ct)
    {
        ctx.Instance.CurrentNodeId = transition.ToId;
        ctx.Instance.UpdatedAt = DateTime.UtcNow;

        var toNode = await _db.GameNodes.FindAsync([transition.ToId], ct)
            ?? throw new InvalidOperationException($"Node {transition.ToId} not found");

        ctx.Instance.CurrentNode = toNode;
        await NodeEnter(ctx, toNode, transition, ct);
    }

    private static void PauseNode(GameInstanceContext ctx, JsonObject pauseState)
        => ctx.SetProperty("_pause", pauseState);

    public async Task ResumeFromPause(GameInstanceContext ctx, CancellationToken ct)
    {
        var pause = ctx.GetProperty("_pause")?.AsObject();
        if (pause is null) return;

        var state = pause["state"]?.GetValue<string>();
        if (state == "transition")
        {
            ctx.DeleteProperty("_pause");
            var transitionId = pause["transition_id"]!.GetValue<long>();
            var transition = await _db.GameTransitions.FindAsync([transitionId], ct)
                ?? throw new InvalidOperationException($"Transition {transitionId} not found");
            await FinishTransition(ctx, transition, ct);
        }
    }

    private async Task<GameTransition> FirstOutTransition(long nodeId, CancellationToken ct)
    {
        return await _db.GameTransitions
            .Where(t => t.FromId == nodeId)
            .OrderBy(t => t.Id)
            .FirstAsync(ct);
    }
}
