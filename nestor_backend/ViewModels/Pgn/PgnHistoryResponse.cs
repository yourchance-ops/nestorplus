using NodaTime;

namespace Nestor.ViewModels.Pgn;

public class PgnHistoryEntry
{
    public required Instant Timestamp { get; set; }
    public required double DG { get; set; }
    public required double FG { get; set; }
    public required double SG { get; set; }
    public required double ZG { get; set; }
}

public class PgnHistoryResponse
{
    public required Guid UserId { get; set; }
    public required List<PgnHistoryEntry> Entries { get; set; }
    public required PgnHistoryEntry Current { get; set; }
}
