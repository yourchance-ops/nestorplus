-- Run as postgres once in each of nestor, yourchance_game, and phpbb.
-- Hangfire creates and owns its own schema using its database CREATE grant.
DO $grants$
BEGIN
    CASE current_database()
        WHEN 'nestor' THEN
            GRANT USAGE, CREATE ON SCHEMA public TO nestor_app;
        WHEN 'yourchance_game' THEN
            GRANT USAGE, CREATE ON SCHEMA public TO yc_app;
        WHEN 'phpbb' THEN
            GRANT USAGE, CREATE ON SCHEMA public TO phpbb;
        ELSE
            RAISE EXCEPTION 'Run these grants in nestor, yourchance_game, or phpbb, not %.', current_database();
    END CASE;
END;
$grants$;
