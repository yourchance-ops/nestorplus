namespace Yourchance.Game.API.Models;

public class KnowledgeQuestion
{
    public long Id { get; set; }
    public string? Type { get; set; }
    public string? Name { get; set; }
    public string? Properties { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }

    public ICollection<KnowledgeQuestionOption> Options { get; set; } = [];
    public ICollection<GameAnswer> GameAnswers { get; set; } = [];
}
