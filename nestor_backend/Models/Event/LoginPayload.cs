namespace Nestor.Models.Event;

public class LoginPayload : BasePayload
{
    public required string UserAgent { get; set; }
}
