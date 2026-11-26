namespace Nestor.Models.Event;

public class LogoutPayload : BasePayload
{
    public required string UserAgent { get; set; }
}
