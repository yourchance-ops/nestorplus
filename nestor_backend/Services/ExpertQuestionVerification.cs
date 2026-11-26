using Google.Api.Gax;
using Google.Api.Gax.Grpc;
using Google.Cloud.RecaptchaEnterprise.V1;
using Grpc.Core;
using Microsoft.Extensions.Options;

namespace Nestor.Services;

public class ExpertQuestionOptions
{
    public string ProjectId { get; set; } = "";
    public string SiteKey { get; set; } = "";
    public string[] AllowedHostnames { get; set; } = [];
    public float MinimumScore { get; set; } = 0.3f;
    public Dictionary<string, string> Recipients { get; set; } = new(StringComparer.Ordinal);
}

public enum ExpertQuestionVerificationResult
{
    Accepted,
    Rejected,
    Unavailable
}

public class ExpertQuestionVerification(IOptions<ExpertQuestionOptions> options, ILogger<ExpertQuestionVerification> logger)
{
    private const string Action = "expert_question";
    private readonly Lazy<RecaptchaEnterpriseServiceClient> _client = new(
        RecaptchaEnterpriseServiceClient.Create, LazyThreadSafetyMode.PublicationOnly);

    public async Task<ExpertQuestionVerificationResult> VerifyAsync(string token, CancellationToken cancellationToken)
    {
        var settings = options.Value;
        if (string.IsNullOrWhiteSpace(settings.ProjectId) || string.IsNullOrWhiteSpace(settings.SiteKey)
            || settings.AllowedHostnames.Length == 0)
        {
            return ExpertQuestionVerificationResult.Unavailable;
        }

        var request = new CreateAssessmentRequest
        {
            Parent = $"projects/{settings.ProjectId}",
            Assessment = new Assessment
            {
                Event = new Google.Cloud.RecaptchaEnterprise.V1.Event
                {
                    SiteKey = settings.SiteKey,
                    Token = token,
                    ExpectedAction = Action
                }
            }
        };

        Assessment assessment;
        try
        {
            assessment = await _client.Value.CreateAssessmentAsync(request,
                CallSettings.FromExpiration(Expiration.FromTimeout(TimeSpan.FromSeconds(5)))
                    .WithCancellationToken(cancellationToken));
        }
        catch (RpcException exception) when (!cancellationToken.IsCancellationRequested)
        {
            logger.LogWarning("Expert question reCAPTCHA assessment failed with status {Status}", exception.StatusCode);
            return ExpertQuestionVerificationResult.Unavailable;
        }
        catch (InvalidOperationException)
        {
            logger.LogWarning("Expert question reCAPTCHA client could not initialize");
            return ExpertQuestionVerificationResult.Unavailable;
        }

        var properties = assessment.TokenProperties;
        if (properties is null || !properties.Valid || properties.Action != Action
            || !settings.AllowedHostnames.Contains(properties.Hostname, StringComparer.OrdinalIgnoreCase)
            || assessment.RiskAnalysis is not { } risk || risk.Score < settings.MinimumScore)
        {
            return ExpertQuestionVerificationResult.Rejected;
        }

        return ExpertQuestionVerificationResult.Accepted;
    }
}
