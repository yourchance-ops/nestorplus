namespace Yourchance.Game.API.Models;

public class GameTransition
{
    public long Id { get; set; }
    public long GameDefinitionId { get; set; }
    public long? FromId { get; set; }   // null = initial transition (no source node)
    public long? ToId { get; set; }
    public string? Name { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }

    public GameDefinition GameDefinition { get; set; } = null!;
    public GameNode? From { get; set; }
    public GameNode? To { get; set; }
}
