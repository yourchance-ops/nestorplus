using Nestor.Models.Users;
using NodaTime;

namespace Nestor.Models.Simulator;

public class SimulatorResult
{
    public Guid Id { get; set; }
    public Instant Timestamp { get; set; }

    public Guid UserId { get; set; }
    public User User { get; set; } = null!;

    public string Type { get; set; }      // Category prefix, e.g. "DG"
    public string Generator { get; set; } // Activity code suffix, e.g. "SIM-01", "L2-SIM-01", or "SR-01"

    public int? Answer { get; set; }    // 0-based index of the chosen option; null for legacy rows
    public bool? Correct { get; set; }  // Null for self-reflections and legacy rows
}
