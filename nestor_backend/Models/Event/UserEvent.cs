using NodaTime;
using Nestor.Models.Users;
using System.Text.Json;

namespace Nestor.Models.Event;

public class UserEvent
{
    public Guid Id { get; set; }
    public Instant Timestamp { get; set; }

    public Guid UserId { get; set; }
    public User User { get; set; } = null!;

    public required JsonDocument Payload { get; set; }
}
