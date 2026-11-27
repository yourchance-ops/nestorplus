using System.Net;
using Google;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Nestor.Models.Users;
using Nestor.Services;

namespace Nestor.Controllers;

[ApiController]
[Authorize(Policy = Roles.ResearchData)]
[Route("research-data")]
[ResponseCache(NoStore = true, Location = ResponseCacheLocation.None)]
public class ResearchDataController(ResearchDataStorage storage) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<ResearchDataPage>> ListAsync(
        [FromQuery] string? pageToken,
        CancellationToken cancellationToken)
    {
        if (!storage.IsConfigured)
        {
            return StatusCode(StatusCodes.Status503ServiceUnavailable);
        }

        try
        {
            return await storage.ListAsync(pageToken, cancellationToken);
        }
        catch (GoogleApiException ex) when (pageToken is not null && ex.HttpStatusCode == HttpStatusCode.BadRequest)
        {
            return BadRequest();
        }
    }

    [HttpGet("download")]
    public async Task<IActionResult> DownloadAsync([FromQuery] string name, CancellationToken cancellationToken)
    {
        if (!storage.IsConfigured)
        {
            return StatusCode(StatusCodes.Status503ServiceUnavailable);
        }

        var url = await storage.CreateDownloadUrlAsync(name, cancellationToken);
        return url is null ? NotFound() : Ok(new { url });
    }
}
