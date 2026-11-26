namespace Nestor.Models.Elearning;

public class LearningModule
{
    public Guid Id { get; set; }
    public required string Name { get; set; }
    public required string Competency { get; set; }
}
