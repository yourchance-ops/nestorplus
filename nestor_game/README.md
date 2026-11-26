# Nestor+ minigame

This standalone financial literacy game runs without an account. ASP.NET Core 10 serves the React and Vite frontend and the game API from the same origin. PostgreSQL stores game definitions, progress, answers, and anonymous leaderboard results.

## Run with Docker Compose

Install Docker with Compose. Run these commands from `nestor_game/` in PowerShell.

```powershell
Copy-Item .env.example .env
```

On macOS or Linux, use `cp .env.example .env`. Edit `.env` and set `DB_PASSWORD` to a strong password. `DB_NAME`, `DB_USER`, and `APP_PORT` can keep their defaults.

```sh
docker compose up -d --build
```

Open `http://localhost:8080/`, or use the port set in `APP_PORT`. The first startup builds the frontend and API, applies database migrations, and loads the initial game data. Later starts preserve the existing game definition and progress.

| Command | Purpose |
| --- | --- |
| `docker compose logs -f app` | Follow application logs. |
| `docker compose down` | Stop the services and keep the database volume. |
| `docker compose up -d` | Start the services again. |
| `docker compose down -v` | Stop the services and delete the database volume, including all saved results. |

The default Development configuration serves plain HTTP. For a public deployment, terminate TLS at the reverse proxy or load balancer and use `ASPNETCORE_ENVIRONMENT=Production`, which requires HTTPS for the session cookie. See the [Compose deployment example](../docs/deployment/game/compose.yaml) or the [Google Cloud runbook](../docs/deployment/google-cloud.md).

## Develop without Docker

Use .NET SDK 10, `dotnet-ef` 10.x, PostgreSQL with `psql`, and Node.js 24 with npm. From `nestor_game/`, set `ConnectionStrings__DefaultConnection` in the API shell. Replace the example credentials below with those for your local game database.

```powershell
$env:ConnectionStrings__DefaultConnection = 'Host=localhost;Database=yourchance_game;Username=yc_app;Password=REPLACE_ME'
dotnet ef database update --project Yourchance.Game.API
```

After migrations succeed, initialize the same database with the guarded seed script.

```powershell
psql -X -h localhost -U yc_app -d yourchance_game -f seed-if-empty.sql
```

After seeding succeeds, start the API in the same PowerShell session.

```powershell
dotnet run --project Yourchance.Game.API --launch-profile http
```

The API listens at `http://localhost:5296/`.

In a second terminal, switch to `nestor_game/frontend/` and create `.env.local` with the API address for the Vite proxy.

```dotenv
VITE_API_HOST=http://localhost:5296
```

```sh
npm ci --legacy-peer-deps
npm run dev
```

Open `http://localhost:5173/`. From `frontend/`, `npm run build` writes the production site to the API's `wwwroot/` directory. From `nestor_game/`, `dotnet build Yourchance.Game.API/Yourchance.Game.API.csproj` builds the API.

## Saved games and upgrades

Game results appear immediately after completion. The game collects no player names, email addresses, or team names. Upgrading a database from a version that collected these details removes the old game accounts and player details. Rolling back the migration recreates the schema only, and older backups may still contain the removed data.

PostgreSQL retains progress, answers, and results across API restarts. The link between the browser session and the current game lives in memory. Restarting the API clears the link, so the browser starts a new game while saved leaderboard results remain available.
