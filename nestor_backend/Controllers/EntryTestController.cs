using System.Security.Claims;
using System.Text.Json;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Nestor.Data;
using Nestor.Models.Pgn;
using Nestor.Models.Users;
using Nestor.Services;
using Nestor.ViewModels.EntryTest;
using NodaTime;

namespace Nestor.Controllers;

[ApiController]
[Route("[controller]")]
public class EntryTestController(IClock clock, NestorDbContext context, IPGNService pgnService) : ControllerBase
{
    private const int QuestionCount = 12;
    private const int MaxPointsPerQuestion = 3;
    private const double MaxScore = QuestionCount * MaxPointsPerQuestion;

    [HttpPost]
    [Authorize]
    public async Task<IActionResult> LoadEntryTestResultAsync([FromBody] EntryTest entryTest)
    {
        var userId = Guid.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

        double dgScore = entryTest.DGQuestions.Sum(q => q.Points) / MaxScore * 100;
        double fgScore = entryTest.FGQuestions.Sum(q => q.Points) / MaxScore * 100;
        double sgScore = entryTest.SGQuestions.Sum(q => q.Points) / MaxScore * 100;
        double zgScore = entryTest.ZGQuestions.Sum(q => q.Points) / MaxScore * 100;

        await using var transaction = await context.Database.BeginTransactionAsync();
        await pgnService.AddScoreAsync(userId, PgnSource.Base, PgnCategory.DG, dgScore);
        await pgnService.AddScoreAsync(userId, PgnSource.Base, PgnCategory.FG, fgScore);
        await pgnService.AddScoreAsync(userId, PgnSource.Base, PgnCategory.SG, sgScore);
        await pgnService.AddScoreAsync(userId, PgnSource.Base, PgnCategory.ZG, zgScore);

        context.EntryTests.Add(new Models.EntryTest.EntryTest
        {
            UserId = userId,
            Timestamp = clock.GetCurrentInstant(),
            Results = JsonSerializer.SerializeToDocument(entryTest, JsonSerializerOptions.Web)
        });

        await context.SaveChangesAsync();
        await transaction.CommitAsync();

        return Ok();
    }

    [HttpGet]
    [Authorize]
    [ResponseCache(NoStore = true, Location = ResponseCacheLocation.None)]
    public async Task<IActionResult> GetEntryTestStatusAsync()
    {
        var userId = Guid.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);

        var completed = User.IsInRole(Roles.Admin)
            || User.IsInRole(Roles.ResearchData)
            || User.IsInRole(Roles.Export)
            || await context.EntryTests.AnyAsync(e => e.UserId == userId);

        return Ok(new { completed });
    }
}
