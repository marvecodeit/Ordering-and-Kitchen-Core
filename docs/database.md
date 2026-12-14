# Database & Docker Init — TableTurn

## Overview

- **Database:** PostgreSQL 16 (Docker)
- **ORM:** Prisma (`apps/api/prisma/schema.prisma`)
- **Cache/queue store:** Redis 7 (Docker)

## Docker services

Defined in `docker-compose.yml`:

- `postgres` — PostgreSQL (`tableturn` DB), port `5432`
- `redis` — Redis, port `6379`
- `api` — NestJS API (build from monorepo)
- `web` — React web (build from monorepo)

Postgres mounts init SQL scripts from:

```text
docker/postgres/init/  ->  /docker-entrypoint-initdb.d/
```

## Init files

### 1) Postgres container init SQL

`docker/postgres/init/001-init.sql`

- Runs automatically on **first** Postgres initialization (empty volume).
- Ensures `tableturn` DB exists.
- Creates `pgcrypto` extension.
- Creates optional local dev role `tableturn_app`.

To re-run init SQL, remove the Postgres volume (destructive):

```bash
docker compose down -v
docker compose up -d postgres redis
```

### 2) DB init script (app/prisma)

`scripts/db-init.sh`

What it does:
- copies `.env.example` to `.env` if missing
- starts `postgres` and `redis` via Docker Compose
- waits for Postgres readiness
- runs Prisma generate + migrate deploy (or guides first migration)

Usage:

```bash
./scripts/db-init.sh
```

Reset (destructive):

```bash
./scripts/db-init.sh --reset
```

## First-time schema migration

When there are no migrations yet, create the initial migration:

```bash
pnpm --filter @tableturn/api exec prisma migrate dev --name init
```

Then for normal deploys:

```bash
pnpm --filter @tableturn/api exec prisma migrate deploy
```

## Local connection

Default `.env.example`:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/tableturn?schema=public"
REDIS_URL="redis://localhost:6379"
```

## Backup / restore (BRD requirement)

BRD requires a restore from backup demonstrated once. Suggested local drill:

```bash
# backup
docker compose exec -T postgres pg_dump -U postgres -d tableturn > backup.sql

# restore (destructive to target DB contents)
cat backup.sql | docker compose exec -T postgres psql -U postgres -d tableturn
```

Record restore drill evidence in release notes/runbook.
