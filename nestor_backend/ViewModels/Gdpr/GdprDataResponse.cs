using System.Text.Json;
using Nestor.Models.Pgn;
using Nestor.ViewModels.Pgn;
using NodaTime;

namespace Nestor.ViewModels.Gdpr;

public class GdprDataResponse
{
    public required GdprUser User { get; set; }
    public required PGNResponse Pgn { get; set; }
    public required IEnumerable<GdprPgnScore> PgnScores { get; set; }
    public required IEnumerable<GdprEvent> Events { get; set; }
    public required IEnumerable<GdprEntryTest> EntryTests { get; set; }
    public required IEnumerable<GdprSimulatorResult> SimulatorResults { get; set; }
}

public class GdprUser
{
    public required string UserName { get; set; }
    public string? Email { get; set; }
    public required Instant LastLogin { get; set; }
}

public class GdprPgnScore
{
    public required Instant CreatedAt { get; set; }
    public required PgnSource Source { get; set; }
    public required PgnCategory Category { get; set; }
    public required double Value { get; set; }
}

public class GdprEvent
{
    public required Instant Timestamp { get; set; }
    public required JsonDocument Payload { get; set; }
}

public class GdprEntryTest
{
    public required Instant Timestamp { get; set; }
    public required JsonDocument Results { get; set; }
}

public class GdprSimulatorResult
{
    public required Instant Timestamp { get; set; }
    public required string Type { get; set; }
    public required string Generator { get; set; }
    public int? Answer { get; set; }
    public bool? Correct { get; set; }
}
