using System.ComponentModel.DataAnnotations;

namespace Nestor.ViewModels;

public record ExpertQuestionRequest(
    [Required, EmailAddress, StringLength(254)] string Email,
    [Required, StringLength(16)] string Category,
    [Required, StringLength(5000)] string Question,
    [Required, StringLength(4096)] string RecaptchaToken);
