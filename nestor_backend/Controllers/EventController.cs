using System.Security.Claims;
using System.Text.Json;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Nestor.Data;
using Nestor.Models.Event;
using NodaTime;

namespace Nestor.Controllers;

[ApiController]
[Route("[controller]")]
public class EventController(IClock clock, NestorDbContext context) : ControllerBase
{
    [HttpPost]
    [Authorize]
    public async Task<IActionResult> LogEventAsync(JsonDocument payload)
    {
        var userId = Guid.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);
        BasePayload validatedPayload;

        try
        {
            var deserializedPayload = payload.Deserialize<BasePayload>(JsonSerializerOptions.Web);
            if (deserializedPayload == null) return BadRequest("Invalid payload");

            validatedPayload = deserializedPayload;
        }
        catch (JsonException)
        {
            return BadRequest("Invalid payload format");
        }

        context.UserEvents.Add(new UserEvent
        {
            Payload = JsonSerializer.SerializeToDocument(validatedPayload, JsonSerializerOptions.Web),
            Timestamp = clock.GetCurrentInstant(),
            UserId = userId
        });

        await context.SaveChangesAsync();
        return Ok();
    }
}
