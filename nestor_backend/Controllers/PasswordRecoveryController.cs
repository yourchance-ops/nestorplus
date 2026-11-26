using Hangfire;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Nestor.Services;
using Nestor.ViewModels.Users;

namespace Nestor.Controllers;

[ApiController]
[AllowAnonymous]
[Route("User")]
[EnableRateLimiting("password-recovery")]
[ResponseCache(NoStore = true, Location = ResponseCacheLocation.None)]
public class PasswordRecoveryController(IBackgroundJobClient jobs, PasswordRecoveryService recovery) : ControllerBase
{
    [HttpPost("forgot-password")]
    public IActionResult ForgotPassword([FromBody] ForgotPasswordRequest request)
    {
        // Queue all valid submissions, even unknown identifiers: account lookup and SMTP
        // cannot affect the response status, body, or timing.
        jobs.Enqueue<PasswordRecoveryService>(s => s.SendResetEmailAsync(request.Identifier));
        return Ok(new { message = "Pokud k zadaným údajům existuje účet s e-mailovou adresou, poslali jsme na ni odkaz pro obnovení hesla." });
    }

    [HttpPost("reset-password")]
    public async Task<IActionResult> ResetPasswordAsync([FromBody] ResetPasswordRequest request)
    {
        if (!await recovery.ResetPasswordAsync(request.UserId, request.Token, request.NewPassword))
        {
            return BadRequest(new { message = "Odkaz není platný nebo vypršel. Požádejte o nový odkaz pro obnovení hesla." });
        }

        return Ok();
    }
}
