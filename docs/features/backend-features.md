# Backend Features (NestJS API) — TableTurn

Source: BRD v1.0 (`LV/DEL/BRD/2026-142`) + Annexure A.

## B1. Tenancy & access control (A.2, R1-R4)

- Multi-tenant: several restaurant companies can use one installation.
- Every tenant-owned record scoped by `companyId`.
- A request for another company's record must return **404 "not found"** (not 403).
- Roles: `ADMINISTRATOR`, `CAFE_MANAGER`, `CASHIER`, `BARISTA`, `KITCHEN`, `HEAD_BARISTA`, `VIEWER`.
- One login per person, tied to one cafe and one role; Administrators and Head Barista work across cafes (R1).
- Bar/kitchen screens sign in once a day as their station (R2).
- Staff can be switched off same day; inactive users cannot sign in (R4).
- Passwords stored as hashes (not readable). Access rules enforced on server.

## B2. Authentication (A.3)

- `POST /api/v1/auth/login` — staff sign in.
- Issues JWT containing user identity, company, outlet (where applicable), and role.
- Guards enforce role/outlet permissions per endpoint.

## B3. Catalog: cafes, items, sizes, choices (R5-R10)

- **Cafes/outlets:** 5 cafes (KP, Baner, Kothrud, VMN, Aundh), stations (bar/kitchen/bakery display).
- **Items:** code, name, category, station, allergens, happy-hour eligibility, seasonal window, active flag.
- **Sizes:** an item has one or more sizes; each size has its own price per cafe (R5).
- **Choice groups:** defined once, attached to many items (R6). Types:
  - required (pick exactly one) — e.g. milk
  - optional single
  - optional multi up to limit — e.g. syrup up to two (R7)
- **Choice options:** name, price delta, optional `removesAllergen` (R8).
- **Allergens:** item can contain allergens (dairy, nuts, gluten, egg); a choice can remove it (e.g. oat milk removes dairy) (R8).
- **Seasonal items:** start/end date (R9).
- **Inactive items:** can be made inactive but remain in past orders (R10). Nothing deleted (rule 6).

## B4. Pricing & happy hour (R11-R14, rules 1-3)

- Prices set **per cafe and per size** (R11). KP is dearer.
- Prices stored/exposed excluding GST (rule 1). GST 5% added on bill.
- Timed price rule model: percentage off listed items, on listed days, between two times, at listed cafes (R12).
- Default happy hour rule (rule 2): 16:00–18:59 (4:00–6:59 PM), Mon–Fri, 20% off drinks marked for happy hour, all cafes except Koregaon Park.
- Choice prices added to size price; percentage discounts apply to full drink including choices (rule 3).
- **Price fixed when order is paid** (R13). Order paid at 6:59 PM keeps happy-hour price even if made at 7:05 PM.
- **Totals worked out on the server**; client totals never trusted (R14, A.4).

## B5. Menu read model (A.3)

- `GET /api/v1/outlets/:id/menu` — menu as guest/cashier sees it now.
- Returns only what is on sale at this outlet at this time:
  - active items only
  - within seasonal window
  - not sold out at outlet (item or required choice availability reflected)
  - includes sizes, cafe price, choice groups/options, allergen marks, happy-hour applicability.

## B6. Orders (R15-R18, R21, rules 3-5)

- `POST /api/v1/orders` — place order (counter, captain, or table QR).
- `GET /api/v1/orders/:id` — order with lines, status, total.
- `POST /api/v1/orders/:id/status` — move order to next status; illegal moves refused.
- Order captures: guest first name, source, outlet, table number (QR), items/sizes/choices, payment mode, paid time.
- **Server computes totals** and stores immutable snapshots (unit price, choice deltas, discount, allergen marks, names).
- **One drink per bar card**: represent as separate order lines/tickets per drink (rule 4).
- Cancellation after bar has started requires cafe manager and reason (R18). Reasons (rule 5): `GUEST_CHANGED_MIND`, `WRONG_ENTRY`, `ITEM_NOT_AVAILABLE`, `REMAKE`, `OTHER` (note required).
- Table-QR orders: KP/VMN only (R16). Payment timing is open point #1.

## B7. Kitchen/bar tickets & pickup (R19-R24)

- `GET /api/v1/kitchen/tickets?station=` — open tickets for a station.
- `POST /api/v1/kitchen/tickets/:id/ready` — mark ticket ready.
- Bar tickets show drinks only, one per card, ordered by paid time (R19).
- Ticket payload includes: guest name (large), drink, size, every choice, allergen-removal mark (R20).
- Mark-ready is one action; when all items of an order are made, name appears on pickup screen (R21).
- Two guests with same first name waiting at same time must be distinguishable on pickup screen (R22) (use display token/suffix).
- Kitchen screen shows food only, with choices (R24).
- Food+drink same-order call timing is open point #2.

## B8. Realtime updates (R23)

- Socket.io pushes new/changed tickets and pickup state.
- New orders appear on bar screen within **2 seconds** without refresh.
- Reconnect catch-up: a screen off Wi‑Fi for 2 minutes shows every drink paid for during that time when it reconnects.
- Events are signals; clients refetch authoritative state on connect/reconnect.

## B9. Sold-out control (R25-R26)

- Sold out by cafe, by item or by one choice (e.g. oat milk finished) (R25).
- Sold-out item/choice disappears from counter and table-QR menus of that cafe at once (R26).
- Order placement validates sold-out state server-side.

## B10. Menu import (R29-R31, A.3)

- `POST /api/v1/imports/menu` — load client menu file as background job (BullMQ).
- Input: CafeTill export (`KC_ITEMS_MODIFIERS_10DEC.xlsx`), sheets `ITEMS` (83 rows) and `MODIFIERS` (420 rows).
- Produces row-by-row report of what was loaded, corrected, or left out for both sheets (R30).
- Loading again must not create duplicates (R31) — idempotent upsert.
- Handles dirty data (see BRD section 8): duplicate codes, size/name variants, mixed GST/price formats, station spellings, happy-hour variants, inconsistent modifier spellings/prices.
- GST-in-price handling is open point #3 (resolve before loading).

## B11. Reports (R27-R28, A.3)

- `GET /api/v1/reports/day?outletId=&date=` — day summary for one outlet.
- Summary includes: orders, items, takings by payment mode, happy-hour discount given, cancellations with reasons (R27).
- Group view across five cafes (R28).
- A closed day does not change (R28/R acceptance #9).

## B12. Health & operations

- `GET /api/v1/health` — health check for hosting/monitoring.
- Structured logging, env-based config.
- DB migrations via Prisma; backup/restore drill supported (BRD section 10).

## B13. Audit/immutability rules

- Nothing deleted (rule 6): soft-deactivate items/users/cafes.
- Order/price snapshots immutable after payment.
- Closed day summary must not change.
- Import jobs keep report/summary for audit.
