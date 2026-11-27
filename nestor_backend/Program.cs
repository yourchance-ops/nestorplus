using System.Net;
using System.Text;
using System.Text.Json;
using System.Threading.RateLimiting;
using Hangfire;
using Hangfire.PostgreSql;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.DataProtection;
using Microsoft.AspNetCore.HttpOverrides;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection.Extensions;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;
using Nestor.Data;
using Nestor.Extensions;
using Nestor.Models.Users;
using Nestor.Services;
using NodaTime;
using NodaTime.Serialization.SystemTextJson;

namespace Nestor;

public partial class Program
{
    private static async Task Main(string[] args)
    {
        var builder = WebApplication.CreateBuilder(args);

        builder.Configuration.AddJsonFile("appsettings.Local.json", optional: true);
        builder.Configuration.AddEnvironmentVariables();

        builder.Services.AddConfiguredCors(builder.Configuration, builder.Environment);

        builder.Services.AddSingleton<IClock>(SystemClock.Instance);
        builder.Services.AddControllers()
            .AddJsonOptions(options =>
            {
                options.JsonSerializerOptions.ConfigureForNodaTime(DateTimeZoneProviders.Tzdb);
                options.JsonSerializerOptions.PropertyNamingPolicy = JsonNamingPolicy.CamelCase;
            });

        builder.Services.AddDbContext<NestorDbContext>(
            options => options.UseNpgsql(
                builder.Configuration.GetConnectionString("DefaultConnection"),
                o => o.UseNodaTime()
            )
        );

        builder.Services.AddHangfire(configuration => {
            configuration
                .SetDataCompatibilityLevel(CompatibilityLevel.Version_180)
                .UseSimpleAssemblyNameTypeSerializer()
                .UseRecommendedSerializerSettings()
                .UsePostgreSqlStorage(options =>
                {
                    options.UseNpgsqlConnection(builder.Configuration.GetConnectionString("HangfireConnection"));
                });
        });

        builder.Services.AddHangfireServer();
        builder.Services.AddScoped<IPGNService, PGNService>();
        builder.Services.AddScoped<ActivityResultService>();
        builder.Services.AddScoped<IAccountDeletionService, AccountDeletionService>();
        builder.Services.AddMemoryCache();
        builder.Services.AddScoped<PasswordRecoveryService>();
        builder.Services.AddScoped<SecurityStampJwtEvents>();
        builder.Services.AddOptions<PasswordRecoveryOptions>()
            .Bind(builder.Configuration.GetSection("PasswordRecovery"))
            .Validate(o => PasswordRecoveryOptions.IsValidResetUrl(o.ResetUrl),
                "PasswordRecovery:ResetUrl must be an absolute HTTPS URL without query or fragment (HTTP is allowed only on loopback).")
            .Validate(o => o.TokenLifetimeMinutes is >= 10 and <= 1440,
                "PasswordRecovery:TokenLifetimeMinutes must be between 10 and 1440.")
            .ValidateOnStart();
        builder.Services.AddOptions<DataProtectionTokenProviderOptions>()
            .Configure<Microsoft.Extensions.Options.IOptions<PasswordRecoveryOptions>>((o, recovery) =>
                o.TokenLifespan = TimeSpan.FromMinutes(recovery.Value.TokenLifetimeMinutes));
        builder.Services.AddOptions<ExpertQuestionOptions>()
            .Bind(builder.Configuration.GetSection("ExpertQuestions"))
            .Validate(o => o.MinimumScore is >= 0 and <= 1,
                "ExpertQuestions:MinimumScore must be between 0 and 1.")
            .ValidateOnStart();
        builder.Services.AddSingleton<ExpertQuestionVerification>();
        builder.Services.AddSingleton<ResearchDataStorage>();

        builder.Services.AddRateLimiter(options =>
        {
            options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
            options.AddPolicy("password-recovery", context => GetClientRateLimit(context, permitLimit: 5));
            options.AddPolicy("expert-question", context => GetClientRateLimit(context, permitLimit: 8));
        });
        var smtpSection = builder.Configuration.GetSection("Smtp");
        var smtpSettings = smtpSection["ConfigJson"] is { } smtpJson
            ? SmtpSettings.FromJson(smtpJson)
            : smtpSection.Get<SmtpSettings>() ?? new SmtpSettings();
        builder.Services.AddSingleton(Options.Create(smtpSettings));

        if (string.IsNullOrWhiteSpace(smtpSettings.Host))
        {
            Console.WriteLine("WARNING: SMTP is not configured — emails are disabled");
            builder.Services.AddSingleton<IEmailService, NoopEmailService>();
        }
        else
        {
            builder.Services.AddScoped<IEmailService, EmailService>();
        }

        builder.Services.AddIdentity<User, IdentityRole<Guid>>(o =>
        {
            o.User.RequireUniqueEmail = true;
            o.Password.RequireNonAlphanumeric = false;
            o.Password.RequireDigit = false;
            o.Password.RequireUppercase = false;
        }).AddEntityFrameworkStores<NestorDbContext>().AddDefaultTokenProviders();
        builder.Services.Replace(ServiceDescriptor.Scoped<IUserValidator<User>, OptionalEmailUserValidator>());

        builder.Services.AddDataProtection()
            .PersistKeysToDbContext<NestorDbContext>();

        builder.Services.AddAuthorization(options =>
        {
            options.AddPolicy(Roles.ResearchData, policy => policy.RequireAuthenticatedUser()
                .RequireAssertion(async context =>
                {
                    if (context.User.Identity?.IsAuthenticated != true || context.Resource is not HttpContext httpContext)
                    {
                        return false;
                    }

                    // Use current Identity membership so SQL grants and revocations take effect on the next request.
                    var userManager = httpContext.RequestServices.GetRequiredService<UserManager<User>>();
                    var user = await userManager.GetUserAsync(context.User);
                    return user is not null && await userManager.IsInRoleAsync(user, Roles.ResearchData);
                }));
        });

        bool isCloudRun = !string.IsNullOrEmpty(Environment.GetEnvironmentVariable("K_SERVICE"));
        builder.Services.Configure<ForwardedHeadersOptions>(options =>
        {
            options.ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto;
            options.ForwardLimit = 1;

            // Cloud Run routes all container traffic through its managed ingress. Self-hosted
            // deployments can opt in when only their reverse proxy can reach the listener.
            if (isCloudRun || builder.Configuration.GetValue<bool>("ForwardedHeaders:TrustImmediateProxy"))
            {
                options.KnownIPNetworks.Clear();
                options.KnownProxies.Clear();
            }
        });

        builder.Services.AddAuthentication(options =>
        {
            options.DefaultSignInScheme = JwtBearerDefaults.AuthenticationScheme;
            options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
            options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
        }).AddJwtBearer(bearerOptions =>
        {
            bearerOptions.SaveToken = false;
            bearerOptions.EventsType = typeof(SecurityStampJwtEvents);
            bearerOptions.TokenValidationParameters = new TokenValidationParameters
            {
                ValidateIssuerSigningKey = true,
                IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(builder.Configuration["JWT:Secret"]!)),
                ValidateIssuer = false,
                ValidateAudience = false,
                ValidateLifetime = true
            };
        });

        var app = builder.Build();

        using (var scope = app.Services.CreateScope())
        {
            var db = scope.ServiceProvider.GetRequiredService<NestorDbContext>();
            await db.Database.MigrateAsync();
        }

        app.Services.GetRequiredService<IRecurringJobManager>().AddOrUpdate<IAccountDeletionService>(
            "overdue-account-deletions", service => service.QueueOverdueDeletionsAsync(), Cron.Hourly());

        if (isCloudRun)
        {
            IPAddress.TryParse(app.Configuration["ForwardedHeaders:CloudRunLoadBalancerAddress"]
                ?? app.Configuration["ExpertQuestions:LoadBalancerAddress"], out var loadBalancerAddress);
            app.UseCloudRunForwardedFor(loadBalancerAddress);
        }
        app.UseForwardedHeaders();
        app.UseCors();
        app.UseRateLimiter();

        app.UseAuthentication();
        app.UseAuthorization();

        app.MapControllers();

        app.Run();
    }

    private static RateLimitPartition<string> GetClientRateLimit(HttpContext context, int permitLimit)
    {
        var address = context.Connection.RemoteIpAddress;
        if (address?.IsIPv4MappedToIPv6 == true)
            address = address.MapToIPv4();

        return RateLimitPartition.GetFixedWindowLimiter(address?.ToString() ?? "unknown",
            _ => new FixedWindowRateLimiterOptions
            {
                PermitLimit = permitLimit,
                Window = TimeSpan.FromMinutes(15),
                QueueLimit = 0
            });
    }
}
