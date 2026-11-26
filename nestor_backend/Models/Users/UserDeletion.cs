namespace Nestor.Models.Users;

public class UserDeletion
{
    public Guid Id { get; set; }
    public Guid UserId { get; set; }
    public string JobId { get; set; } = null!;
    public DateTime ScheduledFor { get; set; }
}
