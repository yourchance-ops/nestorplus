namespace Yourchance.Game.API.Models;

public class GameInstance
{
    public long Id { get; set; }
    public long GameDefinitionId { get; set; }
    public long? CurrentNodeId { get; set; }
    public string? Properties { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }

    public GameDefinition GameDefinition { get; set; } = null!;
    public GameNode? CurrentNode { get; set; }
    public ICollection<GameAnswer> GameAnswers { get; set; } = [];
    public ICollection<GameTriggeredEvent> GameTriggeredEvents { get; set; } = [];
}
