# Architecture — TableTurn

## 1. Constraints (from Annexure A / BRD)

- **Fixed stack:** React 18 + TypeScript; Node.js 22 + TypeScript (NestJS); PostgreSQL + Prisma; Redis; BullMQ; Socket.io; Docker; GitHub Actions; Render.
- **Multi-tenant:** several restaurant companies in one installation; tenant data isolated; other-company record => 404.
- **Fixed API paths:** see `docs/api.md`.
- **Realtime:** new orders appear on bar screen within 2s without refresh; reconnect after Wi-Fi drop catches up without losing orders (R23).
- **Pricing:** server computes totals; browser totals never trusted; price fixed at payment time.
- **Scale:** ~3 orders/min peak (KP), ~1,400 orders/day group, <=50 staff signed in at once.

## 2. Chosen shape: Modular monolith (monorepo)

A modular monolith fits the scale, timeline, and team size. One deployable API + one worker + one web app.

```text
TableTurn monorepo (pnpm + Turborepo)
├── apps/api   (NestJS)  -> REST API + Socket.io gateway
├── apps/web   (React)   -> cashier/bar/kitchen/pickup/table/admin/reports UI
└── packages/* (shared types/utils later, if needed)
```

## 3. Backend (NestJS)

### Modules
- `auth` — login, JWT, role guards.
- `tenancy` (cross-cutting) — company scoping on every query.
- `menu/catalog` — outlets, items, sizes, choice groups, prices, sold-out.
- `pricing` — server-side price calculation + happy-hour rules.
- `orders` — order placement, snapshots, status transitions.
- `kitchen` — station tickets, ready actions, pickup state.
- `imports` — XLSX import as BullMQ background job + row report.
- `reports` — day summary per outlet/group.
- `realtime` — Socket.io rooms/events.

### Runtime processes
- **API process:** NestJS HTTP server + Socket.io.
- **Worker process (future/when needed):** BullMQ processors for imports/heavy jobs (same codebase).

## 4. Data model (PostgreSQL + Prisma)

- Tenant root: `Company`.
- Core: `Outlet`, `User`, `Item`, `ItemSize`, `ItemPrice`, `ChoiceGroup`, `ChoiceOption`, `PriceRule`.
- Orders: `Order`, `OrderLine`, `OrderLineChoice` (immutable snapshots for price/name/allergen).
- Ops: `SoldOut`, `ImportJob`.
- Money stored as integer paise; prices exclude GST.

See `apps/api/prisma/schema.prisma`.

## 5. Realtime design

- Socket.io rooms per company/outlet/station (bar/kitchen/pickup) and per order (table QR).
- Events: `order.placed`, `ticket.updated`, `ticket.ready`, `soldout.changed`.
- Reconnect: client resyncs open tickets/order state on reconnect; DB is source of truth.
- REST remains authoritative.

## 6. Frontend (React)

- Single React app with route-based surfaces:
  - `/login`
  - `/counter` (cashier)
  - `/bar`, `/kitchen`, `/pickup` (station screens)
  - `/table/:outletId/:tableNo` (QR guest)
  - `/admin/*`
  - `/reports/*`
- Mobile-light table flow; touch-friendly station screens.

## 7. Deployment

- Docker for local/dev parity.
- GitHub Actions CI (pnpm install, prisma generate, build, test).
- Render hosting (web API + worker + static/frontend as configured).
- Health check: `GET /api/v1/health`.

## 8. Key design decisions

- Server-side pricing only; snapshots frozen at payment time.
- Idempotent menu import with row-by-row report.
- Soft-deactivate only (no deletes).
- Tenant scoping enforced centrally; cross-tenant access returns 404.
