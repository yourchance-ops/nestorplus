using System.Text;
using Hangfire;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.WebUtilities;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Options;
using Nestor.Data;
using Nestor.Models.Users;

namespace Nestor.Services;

public class PasswordRecoveryOptions
{
    public string ResetUrl { get; set; } = "";
    public int TokenLifetimeMinutes { get; set; } = 60;

    public static bool IsValidResetUrl(string value)
    {
        return Uri.TryCreate(value, UriKind.Absolute, out var uri)
            && (uri.Scheme == Uri.UriSchemeHttps || (uri.Scheme == Uri.UriSchemeHttp && uri.IsLoopback))
            && string.IsNullOrEmpty(uri.UserInfo) && string.IsNullOrEmpty(uri.Query)
            && string.IsNullOrEmpty(uri.Fragment);
    }
}

public class PasswordRecoveryService(
    UserManager<User> userManager,
    NestorDbContext dbContext,
    IEmailService emailService,
    IMemoryCache cache,
    IOptions<PasswordRecoveryOptions> options)
{
    private static readonly object CooldownLock = new();

    // Lookup and SMTP happen off the request path, including for unknown accounts.
    // Never put reset tokens into Hangfire's persisted arguments or logs.
    [AutomaticRetry(Attempts = 0)]
    public async Task SendResetEmailAsync(string identifier)
    {
        identifier = identifier.Trim();
        User? namedUser = await userManager.FindByNameAsync(identifier);
        List<User> users;
        if (namedUser is not null)
        {
            users = [namedUser];
        }
        else
        {
            string? normalizedEmail = userManager.NormalizeEmail(identifier);
            users = await dbContext.Users.Where(u => u.NormalizedEmail == normalizedEmail).ToListAsync();
        }

        users = users.Where(u => !string.IsNullOrWhiteSpace(u.Email) && u.PasswordHash is not null).ToList();
        if (users.Count == 0) return;

        // Legacy data can still contain duplicate addresses. Keep one message per mailbox.
        string email = users[0].Email!;
        string cooldownKey = "password-recovery:" + userManager.NormalizeEmail(email);
        lock (CooldownLock)
        {
            if (cache.TryGetValue(cooldownKey, out _)) return;
            cache.Set(cooldownKey, true, TimeSpan.FromMinutes(5));
        }

        var links = new List<PasswordResetLink>();
        foreach (User user in users.OrderBy(u => u.UserName))
        {
            string token = await userManager.GeneratePasswordResetTokenAsync(user);
            string encodedToken = WebEncoders.Base64UrlEncode(Encoding.UTF8.GetBytes(token));
            // Fragments never reach web-server access logs or HTTP Referer headers.
            string url = options.Value.ResetUrl + "#" + new QueryString()
                .Add("userId", user.Id.ToString()).Add("token", encodedToken).Value!.TrimStart('?');
            links.Add(new PasswordResetLink(user.UserName!, url));
        }

        var emailContent = PasswordResetEmail.Render(links, options.Value.TokenLifetimeMinutes);
        await emailService.SendEmailAsync(email, "NESTOR+ – obnovení hesla", emailContent.Html,
            html: true, textBody: emailContent.Text);
    }

    public async Task<bool> ResetPasswordAsync(Guid userId, string encodedToken, string newPassword)
    {
        string token;
        try
        {
            token = Encoding.UTF8.GetString(WebEncoders.Base64UrlDecode(encodedToken));
        }
        catch (FormatException)
        {
            return false;
        }

        User? user = await userManager.FindByIdAsync(userId.ToString());
        if (user is null) return false;

        // Identity changes the security stamp on success, invalidating all reset links and JWTs.
        // Commit the password change and refresh-token revocation together.
        await using var transaction = await dbContext.Database.BeginTransactionAsync();
        IdentityResult result = await userManager.ResetPasswordAsync(user, token, newPassword);
        if (!result.Succeeded) return false;

        await dbContext.RefreshTokens.Where(t => t.UserId == userId).ExecuteDeleteAsync();
        await transaction.CommitAsync();
        return true;
    }
}
