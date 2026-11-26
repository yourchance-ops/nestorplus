using System.Text.RegularExpressions;
using Microsoft.EntityFrameworkCore;
using Nestor.Data;
using Nestor.Models.Pgn;
using Nestor.Models.Simulator;
using Nestor.ViewModels.SelfReflection;
using NodaTime;

namespace Nestor.Services;

public class ActivityResultService(IClock clock, NestorDbContext context, IPGNService pgnService)
{
    private const string SelfReflectionPrefix = "SR-";
    private const int MaxCodeLength = 20;

    private static readonly Regex SimulatorGenerator = new(
        @"\A(?:L[0-9]+-)?SIM-[0-9]+\z", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant);
    private static readonly Regex SelfReflectionGenerator = new(
        @"\A" + SelfReflectionPrefix + @"[0-9]+\z", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant);

    public async Task SaveResultAsync(
        Guid userId, string code, int answer, bool? correct, PgnSource source, double score)
    {
        if (answer < 0)
            throw new InvalidActivityResultException("Answer index must not be negative.");

        if (string.IsNullOrEmpty(code) || code.Length > MaxCodeLength)
            throw new InvalidActivityResultException("Invalid activity code.");

        var separatorIndex = code.IndexOf('-');
        if (separatorIndex <= 0 || separatorIndex == code.Length - 1)
            throw new InvalidActivityResultException("Invalid activity code.");

        var type = code[..separatorIndex];
        var generator = code[(separatorIndex + 1)..];
        if (!Enum.TryParse<PgnCategory>(type, ignoreCase: true, out var category) ||
            !string.Equals(category.ToString(), type, StringComparison.OrdinalIgnoreCase))
            throw new InvalidActivityResultException("Unknown literacy category.");

        var generatorPattern = source switch
        {
            PgnSource.Simulator => SimulatorGenerator,
            PgnSource.SelfReflection => SelfReflectionGenerator,
            _ => throw new InvalidActivityResultException("Unsupported activity source.")
        };
        if (!generatorPattern.IsMatch(generator))
            throw new InvalidActivityResultException("Activity code does not match the activity type.");

        var isSelfReflection = source == PgnSource.SelfReflection;
        context.SimulatorResults.Add(new SimulatorResult
        {
            Timestamp = clock.GetCurrentInstant(),
            UserId = userId,
            Type = isSelfReflection ? category.ToString() : type,
            Generator = isSelfReflection ? generator.ToUpperInvariant() : generator,
            Answer = answer,
            Correct = correct
        });

        // AddScoreAsync commits the activity and its PGN score together.
        await pgnService.AddScoreAsync(userId, source, category, score);
    }

    public Task<List<string>> GetCompletedSimulatorsAsync(Guid userId)
    {
        return context.SimulatorResults
            .Where(r => r.UserId == userId &&
                !EF.Functions.ILike(r.Generator, SelfReflectionPrefix + "%"))
            .Select(r => r.Type + "-" + r.Generator)
            .Distinct()
            .ToListAsync();
    }

    public Task<List<SelfReflectionAnswerResponse>> GetLatestSelfReflectionAnswersAsync(Guid userId)
    {
        const int minLevel = SelfReflectionResultImportRequest.MinLevel;
        const int maxAnswerIndex = SelfReflectionResultImportRequest.MaxLevel - minLevel;

        return context.SimulatorResults
            .Where(r => r.UserId == userId &&
                EF.Functions.ILike(r.Generator, SelfReflectionPrefix + "%"))
            .GroupBy(r => new { r.Type, r.Generator })
            .Select(group => group
                .OrderByDescending(r => r.Timestamp)
                .ThenByDescending(r => r.Id)
                .Select(r => new SelfReflectionAnswerResponse(
                    r.Type + "-" + r.Generator,
                    r.Answer >= 0 && r.Answer <= maxAnswerIndex ? r.Answer + minLevel : null))
                .First())
            .ToListAsync();
    }
}
