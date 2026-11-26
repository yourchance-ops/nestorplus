namespace Yourchance.Game.API.Models;

public class GameNode
{
    public long Id { get; set; }
    public long GameDefinitionId { get; set; }
    public string? Type { get; set; }
    public string? Properties { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }

    public GameDefinition GameDefinition { get; set; } = null!;
    public ICollection<GameTransition> TransitionsFrom { get; set; } = [];
    public ICollection<GameTransition> TransitionsTo { get; set; } = [];
    public ICollection<GameAnswer> GameAnswers { get; set; } = [];
}
