-- TableTurn local Docker DB initialization
-- Mounted by docker-compose to /docker-entrypoint-initdb.d/
-- Runs only on first Postgres container initialization (empty data volume).

-- Ensure the application database exists (POSTGRES_DB also creates it; this is safe for manual runs).
SELECT 'CREATE DATABASE tableturn'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'tableturn')\gexec

-- Connect to the app database for extension setup.
\connect tableturn

-- Extensions (safe/no-op if already present)
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Optional: dedicated app role for local dev (do not use in production).
DO $$
BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'tableturn_app') THEN
    CREATE ROLE tableturn_app WITH LOGIN PASSWORD 'tableturn_app';
  END IF;
END
$$;

GRANT CONNECT ON DATABASE tableturn TO tableturn_app;
GRANT USAGE ON SCHEMA public TO tableturn_app;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO tableturn_app;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT USAGE, SELECT, UPDATE ON SEQUENCES TO tableturn_app;
