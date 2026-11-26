-- Run as postgres against the postgres database after the Terraform bootstrap.
-- This initial setup expects the four application databases and unused role names.
BEGIN;

CREATE ROLE nestor_app LOGIN;
CREATE ROLE hangfire_app LOGIN;
CREATE ROLE yc_app LOGIN;
CREATE ROLE phpbb LOGIN;

REVOKE CONNECT ON DATABASE nestor, hangfire, yourchance_game, phpbb FROM PUBLIC;

GRANT CONNECT ON DATABASE nestor TO nestor_app;
GRANT CONNECT, CREATE ON DATABASE hangfire TO hangfire_app;
GRANT CONNECT ON DATABASE yourchance_game TO yc_app;
GRANT CONNECT ON DATABASE phpbb TO phpbb;

COMMIT;
