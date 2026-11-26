using Microsoft.AspNetCore.Mvc;
using System.Text.Json.Nodes;
using Yourchance.Game.API.Dtos;
using Yourchance.Game.API.Services.Game;

namespace Yourchance.Game.API.Controllers;

[ApiController]
[Route("app/api/v1")]
public class GamesController(GameEngine engine) : ControllerBase
{
    private const string SessionKey = "current_game_id";

    // POST /app/api/v1/create
    [HttpPost("create")]
    public async Task<GameInstanceDto> Create(CancellationToken ct)
    {
        var instance = await engine.CreateInstance(ct);
        HttpContext.Session.SetString(SessionKey, instance.Id.ToString());

        var loaded = await engine.LoadInstance(instance.Id, ct);
        return GameInstanceMapper.ToDto(loaded);
    }

    // POST /app/api/v1/instance
    [HttpPost("instance")]
    public async Task<GameInstanceDto> Instance(CancellationToken ct)
    {
        var instance = await GetOrCreateInstance(ct);
        return GameInstanceMapper.ToDto(instance);
    }

    // POST /app/api/v1/input
    [HttpPost("input")]
    public async Task<GameInstanceDto> Input([FromBody] InputRequest request, CancellationToken ct)
    {
        var instanceId = GetCurrentGameId();
        if (instanceId is null)
        {
            var created = await engine.CreateInstance(ct);
            HttpContext.Session.SetString(SessionKey, created.Id.ToString());
            instanceId = created.Id;
        }

        var updated = await engine.HandleInput(instanceId.Value, request.Input ?? [], ct);
        return GameInstanceMapper.ToDto(updated);
    }

    // POST /app/api/v1/leaderboard
    [HttpPost("leaderboard")]
    public async Task<LeaderboardDto> Leaderboard(CancellationToken ct)
    {
        var current = await GetOrCreateInstance(ct);
        var ctx = new GameInstanceContext(current);

        var topInstances = await engine.GetLeaderboard(ct);
        var list = topInstances.Select(inst =>
        {
            var instCtx = new GameInstanceContext(inst);
            var isCurrent = inst.Id == current.Id ? (bool?)true : null;
            return new LeaderboardEntryDto(
                instCtx.GetStatInt("savings"),
                isCurrent);
        });

        return new LeaderboardDto(
            list,
            new LeaderboardEntryDto(
                ctx.GetStatInt("savings")));
    }

    // ── helpers ──────────────────────────────────────────────────────────

    private long? GetCurrentGameId()
    {
        var val = HttpContext.Session.GetString(SessionKey);
        return val is not null && long.TryParse(val, out var id) ? id : null;
    }

    private async Task<Yourchance.Game.API.Models.GameInstance> GetOrCreateInstance(CancellationToken ct)
    {
        var id = GetCurrentGameId();
        if (id is not null)
        {
            var existing = await TryLoadInstance(id.Value, ct);
            if (existing is not null) return existing;
        }

        var instance = await engine.CreateInstance(ct);
        HttpContext.Session.SetString(SessionKey, instance.Id.ToString());
        return await engine.LoadInstance(instance.Id, ct);
    }

    private async Task<Yourchance.Game.API.Models.GameInstance?> TryLoadInstance(long id, CancellationToken ct)
    {
        try { return await engine.LoadInstance(id, ct); }
        catch { return null; }
    }
}

public record InputRequest(
    [property: System.Text.Json.Serialization.JsonPropertyName("input")]
    JsonObject? Input
);
