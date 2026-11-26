# Nestor+ backend

The API is a single ASP.NET Core project (`Nestor.csproj`) targeting `net10.0` with nullable reference types and implicit usings enabled. See the [backend README](README.md) for local configuration and deployment.

## Verification

- Run `dotnet build` from `nestor_backend/`. Both local and Docker builds require the authorized private `Services/PGNService.cs` file. Keep it out of published changes.
- Use `dotnet run --launch-profile http` and `http://localhost:5018/` for manual API checks. Startup applies migrations, so use a development database.
- Do not create or add tests.

## Database (PostgreSQL + EF Core)

- Use `DefaultConnection` for application data and `HangfireConnection` for job storage. Keep local credentials and the JWT signing key in `appsettings.Local.json` or environment variables.
- `NestorDbContext` loads entity configurations from `Data/Configurations/` through `ApplyConfigurationsFromAssembly`. For schema changes, create an EF Core migration and follow the root instructions for regenerating the database diagrams.
- Keep the fixed IDs for seeded roles and update their `ConcurrencyStamp` values when changing seed data. `UserConfiguration` omits Identity's phone, lockout, two-factor, and failed-attempt fields.
- Leave generated GUID primary keys unset when creating entities so Npgsql can generate sequential UUIDv7 values.

## Auth

- Normalize missing or blank emails to `null` on account writes. `OptionalEmailUserValidator` preserves username validation and checks uniqueness for supplied addresses. Correct legacy duplicate development emails before changing Identity data for the affected accounts.
- `Roles.Backoffice` expands to `Admin,Export`. `[Authorize(Roles = Roles.Backoffice)]` grants access to users in either role.
- Refresh tokens are stored in `RefreshTokens`, rotated on refresh, and revocable per user. JWT authentication checks the account's security stamp on each authenticated request. Password recovery uses Identity tokens, persists Data Protection keys in PostgreSQL, and changes the security stamp and revokes refresh tokens in the same transaction after a successful reset.
- Hangfire sends password recovery emails and runs the hourly catch-up job for overdue account deletions. Account deletion and successful sign-in coordinate through the same account row in PostgreSQL.

## Domain notes

- PGN covers four literacy areas (`DG`, `FG`, `SG`, `ZG`). Entry tests record `Base` scores using floating-point division by the maximum points for each literacy. Keep calls into PGN behind `IPGNService` and leave its private scoring rules out of public documentation.
- Telemetry payloads use a `type` discriminator. Register each new payload in `Models/Event/BasePayload.cs` with the existing `[JsonDerivedType]` mappings.

## Conventions (enforced by `.editorconfig`)

- Use file-scoped namespaces and prefer primary constructors for controllers and services.
- Put `System.*` imports first and omit unnecessary `this.` qualification. The API serializes JSON property names in camel case.
- Suffix new async methods with `Async` as specified by `.editorconfig`.
