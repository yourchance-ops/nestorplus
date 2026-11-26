#!/bin/sh
set -eu

mode=${1:-serve}
case "$mode" in
  db-init|serve) ;;
  *) echo "Expected db-init or serve." >&2; exit 2 ;;
esac

DB_HOST=${DB_HOST:-db}
DB_PORT=${DB_PORT:-5432}

echo "[entrypoint] Waiting for PostgreSQL at ${DB_HOST}:${DB_PORT}..."
until pg_isready -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" >/dev/null 2>&1; do
  sleep 2
done

# Keep the lock for both scripts on the same connection so concurrent initializers wait.
echo "[entrypoint] Applying migrations and checking seed data..."
PGPASSWORD=$DB_PASSWORD psql -X -h "$DB_HOST" -p "$DB_PORT" -U "$DB_USER" -d "$DB_NAME" \
  -v ON_ERROR_STOP=1 -c "SELECT pg_advisory_lock(hashtextextended('nestor-game-db-init', 0));" \
  -f /app/migrate.sql -f /app/seed-if-empty.sql

if [ "$mode" = serve ]; then
  export ConnectionStrings__DefaultConnection="Host=${DB_HOST};Port=${DB_PORT};Database=${DB_NAME};Username=${DB_USER};Password=${DB_PASSWORD}"
  exec dotnet Yourchance.Game.API.dll
fi
