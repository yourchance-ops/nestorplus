using System.Net;
using System.Text.Json;
using System.Text.Json.Serialization;
using MailKit;
using MailKit.Net.Smtp;
using MailKit.Security;
using Microsoft.Extensions.Options;
using MimeKit;

namespace Nestor.Services;

public class SmtpSettings
{
    private static readonly JsonSerializerOptions SecretJsonOptions = new(JsonSerializerOptions.Web)
    {
        RespectNullableAnnotations = true,
        UnmappedMemberHandling = JsonUnmappedMemberHandling.Disallow
    };

    public string Host { get; set; } = "";
    public int Port { get; set; } = 587;
    public string Username { get; set; } = "";
    public string Password { get; set; } = "";
    public string From { get; set; } = "";
    public bool UseSsl { get; set; } = true;

    internal static SmtpSettings FromJson(string json)
    {
        SmtpSettings? settings;
        try
        {
            settings = JsonSerializer.Deserialize<SmtpSettings>(json, SecretJsonOptions);
        }
        catch (JsonException)
        {
            throw new InvalidOperationException("Smtp:ConfigJson must be a JSON object with valid SMTP settings.");
        }

        if (settings is null || string.IsNullOrWhiteSpace(settings.Host) ||
            string.IsNullOrWhiteSpace(settings.From) || settings.Port is < 1 or > 65535)
        {
            throw new InvalidOperationException("Smtp:ConfigJson requires Host, From, and a valid SMTP port.");
        }

        return settings;
    }
}

public interface IEmailService
{
    Task SendEmailAsync(string to, string subject, string body, bool html = false, Guid? userId = null,
        string? textBody = null, MailboxAddress? replyTo = null, CancellationToken cancellationToken = default);
}

public class NoopEmailService(ILogger<NoopEmailService> logger) : IEmailService
{
    private readonly ILogger<NoopEmailService> _logger = logger;

    public Task SendEmailAsync(string to, string subject, string body, bool html = false, Guid? userId = null,
        string? textBody = null, MailboxAddress? replyTo = null, CancellationToken cancellationToken = default)
    {
        _logger.LogWarning("Email (\"{Subject}\") for user {UserId} not sent — SMTP is not configured", subject, userId);
        return Task.CompletedTask;
    }
}

public class EmailService(IOptions<SmtpSettings> settings, ILogger<EmailService> logger) : IEmailService
{
    private readonly SmtpSettings _settings = settings.Value;
    private readonly ILogger<EmailService> _logger = logger;

    public async Task SendEmailAsync(string to, string subject, string body, bool html = false, Guid? userId = null,
        string? textBody = null, MailboxAddress? replyTo = null, CancellationToken cancellationToken = default)
    {
        var message = new MimeMessage();
        message.From.Add(MailboxAddress.Parse(_settings.From));
        message.To.Add(MailboxAddress.Parse(to));
        if (replyTo is not null)
            message.ReplyTo.Add(replyTo);
        message.Subject = subject;
        message.Body = new BodyBuilder
        {
            HtmlBody = html ? body : null,
            TextBody = html ? textBody : body
        }.ToMessageBody();

        try
        {
            using var client = new SmtpClient();

            await client.ConnectAsync(_settings.Host, _settings.Port,
                _settings.UseSsl ? SecureSocketOptions.StartTls : SecureSocketOptions.None, cancellationToken);

            if (!string.IsNullOrEmpty(_settings.Username))
            {
                await client.AuthenticateAsync(
                    new NetworkCredential(_settings.Username, _settings.Password), cancellationToken);
            }

            await client.SendAsync(message, cancellationToken);
            await client.DisconnectAsync(true, cancellationToken);
            _logger.LogInformation("Email sent with subject \"{Subject}\" for user {UserId}", subject, userId);
        }
        catch (Exception exception)
        {
            // SMTP responses can contain addresses and other message data.
            _logger.LogError("Failed to send email with subject \"{Subject}\" for user {UserId} ({ErrorType})",
                subject, userId, exception.GetType().Name);
            throw;
        }
    }
}
