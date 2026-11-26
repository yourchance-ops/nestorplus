namespace Yourchance.Game.API.Models;

public class GameDefinition
{
    public long Id { get; set; }
    public string? Name { get; set; }
    public string? Properties { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }

    public ICollection<GameNode> GameNodes { get; set; } = [];
    public ICollection<GameInstance> GameInstances { get; set; } = [];
    public ICollection<GameEvent> GameEvents { get; set; } = [];
    public ICollection<GameTransition> GameTransitions { get; set; } = [];
}
