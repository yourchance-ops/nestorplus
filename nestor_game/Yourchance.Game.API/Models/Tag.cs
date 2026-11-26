namespace Yourchance.Game.API.Models;

public class Tag
{
    public long Id { get; set; }
    public string? SourceType { get; set; }
    public long? SourceId { get; set; }
    public string? Name { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
}
