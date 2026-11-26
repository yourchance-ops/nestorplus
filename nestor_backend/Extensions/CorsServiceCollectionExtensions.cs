namespace Nestor.Extensions;

public static class CorsServiceCollectionExtensions
{
    public static IServiceCollection AddConfiguredCors(
        this IServiceCollection services,
        IConfiguration configuration,
        IHostEnvironment environment)
    {
        var allowedOrigins = configuration.GetSection("Cors:AllowedOrigins").Get<string[]>() ?? [];
        if (allowedOrigins.Any(origin =>
                !Uri.TryCreate(origin, UriKind.Absolute, out var uri) ||
                (uri.Scheme != Uri.UriSchemeHttp && uri.Scheme != Uri.UriSchemeHttps) ||
                !string.IsNullOrEmpty(uri.UserInfo) || origin.Contains('*') ||
                !string.Equals(origin, uri.GetLeftPart(UriPartial.Authority), StringComparison.OrdinalIgnoreCase)))
        {
            throw new InvalidOperationException(
                "Cors:AllowedOrigins must contain HTTP(S) origins without wildcards, paths, query strings, fragments or trailing slashes.");
        }

        return services.AddCors(options => options.AddDefaultPolicy(policy =>
        {
            policy.WithOrigins(allowedOrigins).AllowAnyMethod().AllowAnyHeader();
            if (environment.IsDevelopment())
            {
                var configuredOrigins = policy.Build().Origins;
                policy.SetIsOriginAllowed(origin =>
                    configuredOrigins.Contains(origin) ||
                    (Uri.TryCreate(origin, UriKind.Absolute, out var uri) &&
                     (uri.Scheme == Uri.UriSchemeHttp || uri.Scheme == Uri.UriSchemeHttps) &&
                     uri.IsLoopback));
            }
        }));
    }
}
