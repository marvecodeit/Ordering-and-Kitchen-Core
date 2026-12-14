# API — Fixed Endpoints (Annexure A.3)

These addresses and their behaviour are **fixed** (LogicVeda platform tests them automatically). The rest of the design is the team's.

Base prefix: `/api/v1`

## Endpoints

| Method | Path | Purpose | Key behaviour |
|---|---|---|---|
| POST | `/api/v1/auth/login` | Staff sign in | Returns auth token/session for valid active user; enforces role/outlet identity |
| GET | `/api/v1/outlets/{id}/menu` | Menu as guest/cashier sees it now | Only what is on sale at this outlet at this time (active, in-season, not sold out); scoped to tenant |
| POST | `/api/v1/orders` | Place an order (counter, captain or table QR) | Server computes totals; freezes price at payment time; validates sold-out/choices; creates order + lines |
| GET | `/api/v1/orders/{id}` | One order with its lines, status and total | Tenant-scoped; other-company record returns 404 |
| POST | `/api/v1/orders/{id}/status` | Move an order to its next status | Illegal move is refused; cancellation-after-start requires manager + reason (R18) |
| GET | `/api/v1/kitchen/tickets?station=` | Open tickets for one kitchen station | Station filter (`BAR`/`KITCHEN`); ordered by paid time |
| POST | `/api/v1/kitchen/tickets/{id}/ready` | Mark a ticket ready | Marks ticket ready; triggers pickup/name update flow |
| POST | `/api/v1/imports/menu` | Load client menu file as background job | Accepts CafeTill XLSX; enqueues BullMQ job; idempotent; produces row report |
| GET | `/api/v1/reports/day?outletId=&date=` | Day summary for one outlet | Orders/items/takings by payment mode/HH discount/cancellations; closed day immutable |
| GET | `/api/v1/health` | Health check | Service health for deploy/monitoring |

## Rules that apply across endpoints

- **Tenant isolation (A.2):** every tenant-owned record is scoped to company. A request for another company's record must return **404 not found**.
- **Server-side totals (R14/A.4):** totals are worked out on the server. A total sent by a browser is never trusted.
- **Price freeze (R13):** price is fixed when order is paid.
- **No deletion (rule 6):** items/users/cafes are made inactive.
- **Auth/roles (R1-R4):** access enforced on server; inactive users blocked.

## Status / implementation note

Current codebase has NestJS controller stubs for these routes under `apps/api/src/modules/*` with global prefix `api/v1`. Business logic is pending implementation.
