using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Nestor.Data;
using Nestor.Models.Users;
using Nestor.ViewModels.Export;

namespace Nestor.Controllers;

[ApiController]
[Route("[controller]")]
public class ExportController(NestorDbContext context) : ControllerBase
{
    [HttpGet]
    [Authorize(Roles = Roles.Backoffice)]
    public IQueryable<ExportResponse> GetExport()
    {
        return context.UserEvents
            .GroupBy(e => e.UserId)
            .Select(g => new ExportResponse
            {
                UserId = g.Key,
                Events = g.Select(g => new EventExport
                {
                    Payload = g.Payload,
                    Timestamp = g.Timestamp
                })
            });
    }
}
