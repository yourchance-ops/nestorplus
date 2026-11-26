using Microsoft.EntityFrameworkCore;
using Yourchance.Game.API.Data;
using Yourchance.Game.API.Models;

namespace Yourchance.Game.API.Services.Game;

public partial class GameEngine(GameDbContext db)
{
    private readonly GameDbContext _db = db;

    // ── public API ───────────────────────────────────────────────────────

    public async Task<GameInstance> CreateInstance(CancellationToken ct = default)
    {
        var def = await _db.GameDefinitions.FirstAsync(ct);

        var initialTransition = await _db.GameTransitions
            .FirstAsync(t => t.GameDefinitionId == def.Id && t.FromId == null, ct);

        var initProps = def.Properties is not null
            ? System.Text.Json.Nodes.JsonNode.Parse(def.Properties)?["initial_properties"]?.ToJsonString()
            : null;

        var instance = new GameInstance
        {
            GameDefinitionId = def.Id,
            CurrentNodeId = initialTransition.ToId,
            Properties = initProps ?? "{}",
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };
        _db.GameInstances.Add(instance);
        await _db.SaveChangesAsync(ct);
        return instance;
    }

    public async Task<GameInstance> LoadInstance(long id, CancellationToken ct = default)
    {
        return await _db.GameInstances
            .Include(i => i.CurrentNode)
            .Include(i => i.GameTriggeredEvents).ThenInclude(te => te.GameEvent)
            .Include(i => i.GameDefinition).ThenInclude(d => d.GameEvents)
            .FirstAsync(i => i.Id == id, ct);
    }

    public async Task<GameInstance> HandleInput(long instanceId, System.Text.Json.Nodes.JsonObject input, CancellationToken ct = default)
    {
        var instance = await LoadInstance(instanceId, ct);
        var ctx = new GameInstanceContext(instance);

        var activeEvent = instance.GameTriggeredEvents
            .Where(te => te.Active == true)
            .OrderBy(te => te.Id)
            .FirstOrDefault();

        if (activeEvent is not null)
            await HandleEventInput(ctx, activeEvent, input, ct);
        else
            await HandleNodeInput(ctx, input, ct);

        instance.UpdatedAt = DateTime.UtcNow;
        await _db.SaveChangesAsync(ct);
        return instance;
    }

    public async Task<IReadOnlyList<GameInstance>> GetLeaderboard(CancellationToken ct = default)
    {
        return await _db.GameInstances
            .FromSqlRaw("""
                SELECT * FROM game_instances
                WHERE properties->>'state' = 'win'
                ORDER BY (properties->'stats'->>'savings')::numeric::integer DESC
                LIMIT 10
                """)
            .ToListAsync(ct);
    }
}
