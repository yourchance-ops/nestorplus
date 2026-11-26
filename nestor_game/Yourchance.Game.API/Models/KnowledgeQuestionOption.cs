namespace Yourchance.Game.API.Models;

public class KnowledgeQuestionOption
{
    public long Id { get; set; }
    public long KnowledgeQuestionId { get; set; }
    public string? Text { get; set; }
    public string? Properties { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }

    public KnowledgeQuestion KnowledgeQuestion { get; set; } = null!;
    public ICollection<GameAnswer> GameAnswers { get; set; } = [];
}
