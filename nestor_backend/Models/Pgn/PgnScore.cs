using Nestor.Models.Users;
using NodaTime;

namespace Nestor.Models.Pgn;

public class PgnScore
{
    public Guid Id { get; set; }
    public Instant CreatedAt { get; set; }

    public Guid UserId { get; set; }
    public User User { get; set; } = null!;

    public PgnSource Source { get; set; }
    public PgnCategory Category { get; set; }
    public double Value { get; set; }
}
