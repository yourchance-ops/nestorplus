using System.Text.Json.Nodes;
using Yourchance.Game.API.Models;

namespace Yourchance.Game.API.Services.Game;

public class GameInstanceContext
{
    public GameInstance Instance { get; }
    private readonly JsonObject _props;

    public GameInstanceContext(GameInstance instance)
    {
        Instance = instance;
        _props = instance.Properties is not null
            ? (JsonNode.Parse(instance.Properties)?.AsObject() ?? [])
            : [];
    }

    // ── instance properties ──────────────────────────────────────────────

    public JsonNode? GetProperty(string name) => _props[name];

    public void SetProperty(string name, JsonNode? value)
    {
        // A JsonNode can only live in one tree; if the value is already attached
        // (e.g. read from a node's properties or the request body), clone it first.
        if (value?.Parent is not null) value = value.DeepClone();
        _props[name] = value;
        Sync();
    }

    public void DeleteProperty(string name)
    {
        _props.Remove(name);
        Sync();
    }

    // ── stats (nested under 'stats') ─────────────────────────────────────

    private JsonObject GetOrCreateStats()
    {
        if (_props["stats"] is not JsonObject stats)
        {
            stats = [];
            _props["stats"] = stats;
        }
        return stats;
    }

    public int GetStatInt(string name, int defaultValue = 0)
    {
        var val = _props["stats"]?[name];
        if (val is null) return defaultValue;
        try { return val.GetValue<int>(); } catch { return defaultValue; }
    }

    public bool GetStatBool(string name, bool defaultValue = false)
    {
        var val = _props["stats"]?[name];
        if (val is null) return defaultValue;
        try { return val.GetValue<bool>(); } catch { return defaultValue; }
    }

    public JsonArray GetStatArray(string name)
        => _props["stats"]?[name]?.AsArray() ?? [];

    public void SetStatInt(string name, int value)
    {
        if ((name == "energy" || name == "happiness") && value > 100) value = 100;
        GetOrCreateStats()[name] = value;
        Sync();
    }

    public void SetStatBool(string name, bool value)
    {
        GetOrCreateStats()[name] = value;
        Sync();
    }

    public void AppendToStatArray(string name, JsonObject item)
    {
        // Clone if the item is already attached to another tree (see SetProperty).
        if (item.Parent is not null) item = item.DeepClone().AsObject();
        var stats = GetOrCreateStats();
        if (stats[name] is not JsonArray arr)
        {
            arr = [];
            stats[name] = arr;
        }
        arr.Add(item);
        Sync();
    }

    public void FilterStatArray(string name, Func<JsonObject, bool> keep)
    {
        var arr = _props["stats"]?[name]?.AsArray();
        if (arr is null) return;
        for (int i = arr.Count - 1; i >= 0; i--)
        {
            if (arr[i] is JsonObject obj && !keep(obj))
                arr.RemoveAt(i);
        }
        Sync();
    }

    public void ReplaceStatArray(string name, JsonArray newArr)
    {
        GetOrCreateStats()[name] = JsonNode.Parse(newArr.ToJsonString())!.AsArray();
        Sync();
    }

    // ── node property helper (read-only) ─────────────────────────────────

    public static JsonNode? NodeProperty(GameNode node, string name)
    {
        if (node.Properties is null) return null;
        return JsonNode.Parse(node.Properties)?[name];
    }

    // ── internals ────────────────────────────────────────────────────────

    public void Sync() => Instance.Properties = _props.ToJsonString();
}
