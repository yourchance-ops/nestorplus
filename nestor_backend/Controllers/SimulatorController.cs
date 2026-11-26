using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Nestor.Models.Pgn;
using Nestor.Services;
using Nestor.ViewModels.Simulator;

namespace Nestor.Controllers;

[ApiController]
[Authorize]
[Route("[controller]")]
public class SimulatorController(ActivityResultService results) : ControllerBase
{
    [HttpPost("result")]
    public async Task<IActionResult> SubmitResultAsync(SimulatorResultImportRequest request)
    {
        var userId = Guid.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);
        try
        {
            await results.SaveResultAsync(userId, request.Code, request.Answer, request.Correct,
                PgnSource.Simulator, request.Correct ? 100 : 0);
            return Ok();
        }
        catch (InvalidActivityResultException exception)
        {
            return BadRequest(exception.Message);
        }
    }

    [HttpGet("completed")]
    public async Task<ActionResult<List<string>>> GetCompletedSimulatorsAsync()
    {
        var userId = Guid.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);
        return Ok(await results.GetCompletedSimulatorsAsync(userId));
    }
}
