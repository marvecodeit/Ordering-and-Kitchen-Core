# TableTurn

Cafe ordering and bar display system for Kettle & Crumb Cafes LLP (Pune). Release 1.0.

## Project overview

- Client: Kettle & Crumb Cafes LLP (5 cafes: KP, Baner, Kothrud, Viman Nagar, Aundh)
- Goal: reliable counter/table ordering, live bar/kitchen/pickup screens, server-side pricing, menu import, and day summaries.
- Docs: see [`docs/README.md`](./docs/README.md)

## Features

- Counter and table-QR ordering
- Sizes, choices and allergen marks
- Live bar, kitchen and pickup screens
- Per-outlet prices, happy hour and sold-out control
- Day summaries per outlet and for the group
- Menu import with a row-by-row report

## Tech stack

React 18, Node.js 22 (NestJS), TypeScript, PostgreSQL, Prisma, Redis, BullMQ, Socket.io, Docker, GitHub Actions, Render.

## Monorepo

- `apps/api` — NestJS API (`/api/v1` fixed endpoints)
- `apps/web` — React + Vite frontend
- `docs/` — project docs (overview, architecture, API, features, DB)

## Local setup

```bash
# 1) install deps
pnpm install

# 2) start DB/Redis and run prisma generate/migrate
./scripts/db-init.sh

# 3) run apps
pnpm dev:api
pnpm dev:web
```

## Docker

```bash
docker compose up -d postgres redis
# or full stack
docker compose up --build
```

## Contributing

All changes go through reviewed pull requests.
Client decisions are recorded, with dates, in `docs/decision-log.md`.
