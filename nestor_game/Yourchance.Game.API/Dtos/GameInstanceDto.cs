using System.Text.Json.Nodes;
using System.Text.Json.Serialization;
using Yourchance.Game.API.Models;

namespace Yourchance.Game.API.Dtos;

public record GameNodeDto(
    [property: JsonPropertyName("type")] string? Type,
    [property: JsonPropertyName("properties")] JsonNode? Properties
);

public record TriggeredEventDto(
    [property: JsonPropertyName("type")] string? Type,
    [property: JsonPropertyName("kind")] string? Kind,   // "screen" or "modal" (matches Rails enum string)
    [property: JsonPropertyName("properties")] JsonNode? Properties,
    [property: JsonPropertyName("active")] bool? Active
);

public record GameInstanceDto(
    [property: JsonPropertyName("id")] long Id,
    [property: JsonPropertyName("current_node")] GameNodeDto? CurrentNode,
    [property: JsonPropertyName("properties")] JsonNode? Properties,
    [property: JsonPropertyName("events")] IEnumerable<TriggeredEventDto> Events
);

public record LeaderboardEntryDto(
    [property: JsonPropertyName("savings")] int Savings,
    [property: JsonPropertyName("current")] bool? Current = null
);

public record LeaderboardDto(
    [property: JsonPropertyName("list")] IEnumerable<LeaderboardEntryDto> List,
    [property: JsonPropertyName("current")] LeaderboardEntryDto Current
);

public static class GameInstanceMapper
{
    public static GameInstanceDto ToDto(GameInstance instance)
    {
        var nodeDto = instance.CurrentNode is not null
            ? new GameNodeDto(
                instance.CurrentNode.Type,
                Parse(instance.CurrentNode.Properties))
            : null;

        var events = instance.GameTriggeredEvents
            .OrderBy(te => te.Id)
            .Select(te => new TriggeredEventDto(
                te.GameEvent?.Type,
                KindToString(te.GameEvent?.Kind),
                Parse(te.Properties),
                te.Active));

        return new GameInstanceDto(
            instance.Id,
            nodeDto,
            Parse(instance.Properties),
            events);
    }

    private static string? KindToString(int? kind) => kind switch
    {
        0 => "screen",
        1 => "modal",
        _ => null
    };

    private static JsonNode? Parse(string? json)
        => json is not null ? JsonNode.Parse(json) : null;
}
