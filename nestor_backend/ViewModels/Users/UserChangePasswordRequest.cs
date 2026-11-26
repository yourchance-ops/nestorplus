namespace Nestor.ViewModels.Users;

public class UserChangePasswordRequest
{
    public required string CurrentPassword { get; set; }
    public required string NewPassword { get; set; }
}
