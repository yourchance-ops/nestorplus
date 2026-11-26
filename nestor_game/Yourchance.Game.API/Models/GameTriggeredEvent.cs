namespace Yourchance.Game.API.Models;

public class GameTriggeredEvent
{
    public long Id { get; set; }
    public long GameInstanceId { get; set; }
    public long GameEventId { get; set; }
    public string? Properties { get; set; }
    public bool? Active { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }

    public GameInstance GameInstance { get; set; } = null!;
    public GameEvent GameEvent { get; set; } = null!;
}
