-- Initialization errors stop psql and abort container startup.
\set ON_ERROR_STOP on
BEGIN;

-- The check and seed share the same locks and transaction. A concurrent startup
-- waits for the first initialization to finish, then sees the existing game definition.
LOCK TABLE game_answers, game_definitions, game_events, game_instances,
  game_nodes, game_transitions, game_triggered_events,
  knowledge_question_options, knowledge_questions, tags
  IN ACCESS EXCLUSIVE MODE;

SELECT EXISTS (SELECT 1 FROM game_definitions) AS has_game_definition \gset

\if :has_game_definition
  \echo [entrypoint] Definice hry existuje, seed preskocen.
\else
  DO $$
  BEGIN
    IF EXISTS (
      SELECT 1 FROM game_answers
      UNION ALL SELECT 1 FROM game_events
      UNION ALL SELECT 1 FROM game_instances
      UNION ALL SELECT 1 FROM game_nodes
      UNION ALL SELECT 1 FROM game_transitions
      UNION ALL SELECT 1 FROM game_triggered_events
      UNION ALL SELECT 1 FROM knowledge_question_options
      UNION ALL SELECT 1 FROM knowledge_questions
      UNION ALL SELECT 1 FROM tags
    ) THEN
      RAISE EXCEPTION 'Missing game definition, but other game tables contain data. Automatic seeding refused; inspect and repair the database.';
    END IF;
  END;
  $$;

  \echo [entrypoint] Herni tabulky jsou prazdne, spoustim seed.
  \ir seed.sql
\endif

COMMIT;
