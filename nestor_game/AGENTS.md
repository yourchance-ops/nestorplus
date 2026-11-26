# Nestor+ minigame

The standalone game consists of an ASP.NET Core 10 API in `Yourchance.Game.API/` and a React 16, Redux, and Vite frontend in `frontend/`. See the [game README](README.md) for Docker Compose and local development setup.

## Verification

- From `nestor_game/`, run `dotnet build Yourchance.Game.API/Yourchance.Game.API.csproj` to verify API changes.
- From `frontend/`, install with `npm ci --legacy-peer-deps` to match the Docker build, then run `npm run build`. The default output is the generated `Yourchance.Game.API/wwwroot/` directory. Keep generated assets out of source changes.
- For gameplay changes, start a game, progress through the affected screens, and check results and the anonymous leaderboard in the browser. Use a separate development database.
- Do not create or add tests.

## API and game state

- `GamesController` exposes the browser API under `/app/api/v1`. During development, Vite proxies `/app/api` to `VITE_API_HOST`. In a packaged build the API serves both the SPA and game endpoints from the same origin.
- `GameEngine` applies scenario transitions, questions, events, and scoring using the game definition in PostgreSQL. When changing persisted state or DTOs, check existing game data and the React consumers.
- Keep the game account-free and the leaderboard anonymous. `current_game_id` links a browser session to a game instance in the in-memory session store. Instances, answers, and outcomes persist in PostgreSQL. Preserve the HTTPS-only session cookie in Production.

## Database and deployment

- `GameDbContext` uses PostgreSQL with `snake_case` column and table names and maps flexible property objects to `jsonb`. For schema changes, create an EF Core migration and regenerate the diagrams as directed in the root [AGENTS.md](../AGENTS.md).
- The API does not migrate or seed the database at startup. Standalone Compose uses the Docker entrypoint to apply migrations and run `seed-if-empty.sql`. Cloud Run uses the `db-init` image in a separate initialization job before running the `cloud-run` image.
- `seed.sql` provides the initial scenario data. The guarded seed skips databases with an existing game definition and refuses to overwrite partially populated tables. Plan changes to existing scenario data explicitly and preserve saved games and results.
