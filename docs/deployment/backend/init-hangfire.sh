#!/bin/sh
# Runs only when an empty database volume is initialized.
psql --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" \
  --set=ON_ERROR_STOP=1 --set=jobs_password="${JOBS_DB_PASSWORD:?}" <<'SQL'
CREATE USER hangfire WITH PASSWORD :'jobs_password';
CREATE DATABASE hangfire OWNER hangfire;
SQL
