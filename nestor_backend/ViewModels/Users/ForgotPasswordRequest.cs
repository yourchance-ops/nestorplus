using System.ComponentModel.DataAnnotations;

namespace Nestor.ViewModels.Users;

public class ForgotPasswordRequest
{
    [Required, StringLength(256)]
    public required string Identifier { get; set; }
}
