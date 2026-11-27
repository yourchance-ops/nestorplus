# Nestor+ backend

This ASP.NET Core 10 API handles authentication, learning activity results, telemetry and exports for the [main frontend](../nestor_frontend/README.md). It uses PostgreSQL for application data and Hangfire for background work such as password recovery emails and account deletion.

## Requirements

- .NET SDK 10.
- A PostgreSQL instance with an application database and a separate Hangfire database. Use database credentials that can create and update the schemas in their respective databases.
- An authorized copy of `Services/PGNService.cs`. The project references the private PGN implementation at compile time, so a public checkout alone cannot build or run the backend. See [NOTICE](../NOTICE).

## Run locally

From `nestor_backend/`, create the ignored `appsettings.Local.json` file. Replace the example connection strings and signing secret with your own development values.

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Host=localhost;Database=nestor;Username=nestor;Password=REPLACE_ME",
    "HangfireConnection": "Host=localhost;Database=hangfire;Username=hangfire;Password=REPLACE_ME"
  },
  "JWT": {
    "Secret": "REPLACE_WITH_A_RANDOM_SECRET_OF_AT_LEAST_32_BYTES"
  },
  "PasswordRecovery": {
    "ResetUrl": "http://localhost:5173/obnoveni-hesla"
  }
}
```

Run `dotnet run --launch-profile http`. The API listens at `http://localhost:5018/`. It applies application migrations and initializes Hangfire storage on startup. The Development CORS policy accepts loopback origins, including the local Vite server. Use `http://localhost:5018/` as the frontend's `VITE_API_ENDPOINT`.

Configuration can also be supplied through environment variables, such as `ConnectionStrings__DefaultConnection` and `JWT__Secret`, which override JSON settings. Configure `Smtp` to send email, and `ExpertQuestions` and reCAPTCHA Enterprise credentials to verify and route expert questions. Set `Cors:AllowedOrigins` to the frontend origins when deploying outside Development.

## Research downloads

`GET /research-data` lists files in `ResearchData:Bucket` and accepts the `nextPageToken` from the response as the next request's `pageToken`. `GET /research-data/download?name=OBJECT_NAME` returns a five-minute signed URL for the named file. Both endpoints require the `ResearchData` Identity role, which is seeded by a migration and checked against current database membership on each request. The download endpoint takes the complete object name, including any folder prefix.

Cloud Run supplies the bucket name and uses its runtime identity for Cloud Storage and IAM signing. For local verification, set `ResearchData__Bucket` to a development bucket and use Application Default Credentials with object list and get access and support for IAM signing. The API returns `503` for research requests when no bucket is configured.

## Build and deploy

- Run `dotnet build` from `nestor_backend/` to check compilation without connecting to PostgreSQL.
- Run `docker build -t nestor-backend .` from the same directory to build the API image. The image exposes port `8080`. Provide runtime configuration separately.
- See the [Docker Compose example](../docs/deployment/backend/compose.yaml) and [Google Cloud runbook](../docs/deployment/google-cloud.md) for deployment configuration.
