using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.Extensions.Options;
using MimeKit;
using Nestor.Services;
using Nestor.ViewModels;

namespace Nestor.Controllers;

[ApiController]
[AllowAnonymous]
[Route("expert-questions")]
[EnableRateLimiting("expert-question")]
public class ExpertQuestionController(
    IOptions<ExpertQuestionOptions> options,
    IEmailService emailService,
    ExpertQuestionVerification verification,
    ILogger<ExpertQuestionController> logger) : ControllerBase
{
    [HttpPost]
    [RequestSizeLimit(64 * 1024)]
    public async Task<IActionResult> SendAsync(ExpertQuestionRequest request, CancellationToken cancellationToken)
    {
        string? topic = request.Category switch
        {
            "financni" => "Finanční oblast",
            "digitalni" => "Digitální oblast",
            "socialni" => "Sociální oblast",
            _ => null
        };
        if (topic is null || !MailboxAddress.TryParse(request.Email, out var replyTo)
            || !string.Equals(replyTo.Address, request.Email, StringComparison.Ordinal))
        {
            return BadRequest();
        }

        if (!options.Value.Recipients.TryGetValue(request.Category, out string? recipient)
            || !MailboxAddress.TryParse(recipient, out _))
        {
            return StatusCode(StatusCodes.Status503ServiceUnavailable);
        }

        var result = await verification.VerifyAsync(request.RecaptchaToken, cancellationToken);
        if (result == ExpertQuestionVerificationResult.Unavailable)
            return StatusCode(StatusCodes.Status503ServiceUnavailable);
        if (result == ExpertQuestionVerificationResult.Rejected)
            return StatusCode(StatusCodes.Status403Forbidden);

        using var sendTimeout = new CancellationTokenSource(TimeSpan.FromSeconds(15));
        try
        {
            await emailService.SendEmailAsync(recipient, $"Nestor+ – dotaz pro odborníka ({topic})",
                request.Question.Trim(), replyTo: replyTo, cancellationToken: sendTimeout.Token);
        }
        catch (Exception exception)
        {
            logger.LogWarning("Expert question email failed for category {Category} ({ErrorType})",
                request.Category, exception.GetType().Name);
            return StatusCode(StatusCodes.Status502BadGateway);
        }

        logger.LogInformation("Expert question sent for category {Category}", request.Category);
        return NoContent();
    }
}
