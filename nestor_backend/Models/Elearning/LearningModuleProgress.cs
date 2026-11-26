using Nestor.Models.Users;

namespace Nestor.Models.Elearning;

public class LearningModuleProgress
{
    public enum ProgressStatusEnum
    {
        NotStarted,
        InProgress,
        Completed
    }

    public Guid LearningModuleId { get; set; }
    public LearningModule LearningModule { get; set; } = null!;

    public Guid UserId { get; set; }
    public User User { get; set; } = null!;

    public ProgressStatusEnum ProgressStatus { get; set; }
}
