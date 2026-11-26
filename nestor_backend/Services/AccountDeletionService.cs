using Hangfire;
using Microsoft.EntityFrameworkCore;
using Nestor.Data;
using Nestor.Models.Users;

namespace Nestor.Services;

public interface IAccountDeletionService
{
    Task<bool> ScheduleDeletionAsync(Guid userId);
    Task CancelDeletionAsync(Guid userId);
    Task DeleteAccountAsync(Guid userId);
    Task QueueOverdueDeletionsAsync();
}

public class AccountDeletionService(
    NestorDbContext context,
    IBackgroundJobClient jobs
) : IAccountDeletionService
{
    private static readonly TimeSpan Delay = TimeSpan.FromDays(30);

    public async Task<bool> ScheduleDeletionAsync(Guid userId)
    {
        await using var transaction = await context.Database.BeginTransactionAsync();
        if (!await LockUserAsync(userId))
            return false;

        if (await context.UserDeletions.AnyAsync(d => d.UserId == userId))
            return true;

        DateTime scheduledFor = DateTime.UtcNow.Add(Delay);
        string jobId = jobs.Schedule<IAccountDeletionService>(
            s => s.DeleteAccountAsync(userId),
            new DateTimeOffset(scheduledFor)
        );

        context.UserDeletions.Add(new UserDeletion
        {
            UserId = userId,
            JobId = jobId,
            ScheduledFor = scheduledFor
        });

        await context.SaveChangesAsync();
        await transaction.CommitAsync();
        return true;
    }

    public Task CancelDeletionAsync(Guid userId)
    {
        return context.UserDeletions.Where(d => d.UserId == userId).ExecuteDeleteAsync();
    }

    public async Task DeleteAccountAsync(Guid userId)
    {
        await using var transaction = await context.Database.BeginTransactionAsync();
        await LockUserAsync(userId);

        var requests = context.UserDeletions.Where(d => d.UserId == userId);
        if (!await requests.AnyAsync(d => d.ScheduledFor <= DateTime.UtcNow))
            return;

        // The user FK cascades remove Identity records, tokens, results and telemetry.
        await context.Users.Where(u => u.Id == userId).ExecuteDeleteAsync();
        await requests.ExecuteDeleteAsync();
        await transaction.CommitAsync();
    }

    public async Task QueueOverdueDeletionsAsync()
    {
        // Also pick up requests whose original jobs finished before deletion was implemented.
        List<Guid> overdueUserIds = await context.UserDeletions
            .Where(d => d.ScheduledFor <= DateTime.UtcNow)
            .Select(d => d.UserId)
            .Distinct()
            .ToListAsync();

        foreach (Guid userId in overdueUserIds)
            jobs.Enqueue<IAccountDeletionService>(s => s.DeleteAccountAsync(userId));
    }

    private Task<bool> LockUserAsync(Guid userId)
    {
        // Request submission, successful sign-in and the worker serialize on the user row.
        return context.Users
            .FromSql($"""SELECT * FROM "AspNetUsers" WHERE "Id" = {userId} FOR UPDATE""")
            .AnyAsync();
    }
}
