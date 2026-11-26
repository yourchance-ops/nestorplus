namespace Yourchance.Game.API.Models;

public class GameEvent
{
    public long Id { get; set; }
    public string? Type { get; set; }
    public int? Kind { get; set; }
    public string? Properties { get; set; }
    public long GameDefinitionId { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }

    public GameDefinition GameDefinition { get; set; } = null!;
    public ICollection<GameTriggeredEvent> GameTriggeredEvents { get; set; } = [];
}
