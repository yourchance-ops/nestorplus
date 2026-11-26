using System.ComponentModel.DataAnnotations;

namespace Nestor.ViewModels.Users;

public class ResetPasswordRequest
{
    public Guid UserId { get; set; }

    [Required, StringLength(4096)]
    public required string Token { get; set; }

    [Required, StringLength(128, MinimumLength = 6)]
    public required string NewPassword { get; set; }
}
