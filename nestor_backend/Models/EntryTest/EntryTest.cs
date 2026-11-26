using System.Text.Json;
using Nestor.Models.Users;
using NodaTime;

namespace Nestor.Models.EntryTest;

public class EntryTest
{
    public Guid Id { get; set; }
    public Instant Timestamp { get; set; }

    public Guid UserId { get; set; }
    public User User { get; set; } = null!;

    public required JsonDocument Results { get; set; }
}
