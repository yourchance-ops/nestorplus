using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Nestor.Models.Pgn;
using Nestor.Services;
using Nestor.ViewModels.SelfReflection;

namespace Nestor.Controllers;

[ApiController]
[Authorize]
[Route("self-reflection")]
public class SelfReflectionController(ActivityResultService results) : ControllerBase
{
    [HttpPost("result")]
    public async Task<IActionResult> SubmitResultAsync(SelfReflectionResultImportRequest request)
    {
        var userId = Guid.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);
        var answer = request.Level - SelfReflectionResultImportRequest.MinLevel;
        var score = 100.0 * answer /
            (SelfReflectionResultImportRequest.MaxLevel - SelfReflectionResultImportRequest.MinLevel);

        try
        {
            await results.SaveResultAsync(userId, request.Code, answer, null, PgnSource.SelfReflection, score);
            return Ok();
        }
        catch (InvalidActivityResultException exception)
        {
            return BadRequest(exception.Message);
        }
    }

    [HttpGet("answers")]
    public async Task<ActionResult<List<SelfReflectionAnswerResponse>>> GetLatestAnswersAsync()
    {
        var userId = Guid.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);
        return Ok(await results.GetLatestSelfReflectionAnswersAsync(userId));
    }
}
