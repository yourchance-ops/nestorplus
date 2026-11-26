using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Nestor.Models.Users;
using Nestor.Services;
using Nestor.ViewModels.Pgn;

namespace Nestor.Controllers;

[ApiController]
[Route("[controller]")]
public class PGNController(IPGNService PGNService) : ControllerBase
{
    [HttpGet]
    [Authorize]
    [Route("{id:guid}")]
    public async Task<ActionResult<PGNResponse>> GetUserPGN(Guid id)
    {
        Claim? user = User.Claims.FirstOrDefault(c => c.Type == ClaimTypes.NameIdentifier);
        if (user is null || Guid.Parse(user.Value) != id)
        {
            return BadRequest();
        }

        return Ok(await PGNService.GetUserPgn(id));
    }

    [HttpGet]
    [Authorize]
    [Route("{id:guid}/adjusted")]
    public async Task<ActionResult<PGNResponse>> GetUserPGNAdjusted(Guid id)
    {
        Claim? user = User.Claims.FirstOrDefault(c => c.Type == ClaimTypes.NameIdentifier);
        if (user is null || Guid.Parse(user.Value) != id)
        {
            return BadRequest();
        }

        return Ok(await PGNService.GetUserAdjustedPgn(id));
    }

    [HttpGet]
    [Authorize(Roles = Roles.Backoffice)]
    [Route("")]
    public async Task<ActionResult<List<PGNResponse>>> GetAllPGN()
    {
        return Ok(await PGNService.ExportAllPGNs());
    }
}
