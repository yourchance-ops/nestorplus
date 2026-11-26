namespace Yourchance.Game.API.Models;

public class GameAnswer
{
    public long Id { get; set; }
    public long GameInstanceId { get; set; }
    public long GameNodeId { get; set; }
    public long KnowledgeQuestionId { get; set; }
    public long? KnowledgeQuestionOptionId { get; set; }
    public string? Properties { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }

    public GameInstance GameInstance { get; set; } = null!;
    public GameNode GameNode { get; set; } = null!;
    public KnowledgeQuestion KnowledgeQuestion { get; set; } = null!;
    public KnowledgeQuestionOption? KnowledgeQuestionOption { get; set; }
}
