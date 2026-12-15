#!/usr/bin/env bash
set -euo pipefail

# TableTurn DB init for Docker/local development.
# Usage:
#   ./scripts/db-init.sh            # start postgres+redis, run prisma generate+migrate
#   ./scripts/db-init.sh --reset    # reset DB (DESTRUCTIVE), then migrate
#
# Requirements: Docker, pnpm, Node 22+ (for local prisma CLI) OR run via docker compose.

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

if [ ! -f ".env" ]; then
  echo "No .env found. Copying .env.example -> .env"
  cp .env.example .env
fi

echo "Starting postgres and redis..."
docker compose up -d postgres redis

echo "Waiting for postgres to be ready..."
until docker compose exec -T postgres pg_isready -U postgres -d tableturn >/dev/null 2>&1; do
  sleep 1
done

echo "Postgres is ready."

# Run Prisma from apps/api. Uses DATABASE_URL from env/.env.
export DATABASE_URL="${DATABASE_URL:-postgresql://postgres:postgres@localhost:5432/tableturn?schema=public}"

if [ "${1:-}" = "--reset" ]; then
  echo "Resetting database (DESTRUCTIVE)..."
  pnpm --filter @tableturn/api exec prisma migrate reset --force --skip-seed
else
  echo "Running Prisma generate..."
  pnpm --filter @tableturn/api exec prisma generate

  echo "Running Prisma migrations (deploy)..."
  pnpm --filter @tableturn/api exec prisma migrate deploy || {
    echo "No migrations found yet. For first-time schema setup, run:"
    echo "  pnpm --filter @tableturn/api exec prisma migrate dev --name init"
    exit 0
  }
fi

echo "DB init complete."
