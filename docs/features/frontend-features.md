# Frontend Features (React Web) — TableTurn

Source: BRD v1.0 (`LV/DEL/BRD/2026-142`).

## F1. Shared frontend foundations

- React 18 + TypeScript (Vite).
- Role-based routing/guards (Administrator, Cafe Manager, Cashier, Barista, Kitchen, Head Barista, Viewer).
- API client for fixed `/api/v1/*` endpoints.
- Socket.io client for live screens with reconnect catch-up.
- Server is source of truth for prices/totals/status; UI displays server results.

## F2. Login & session

- Staff login screen (`POST /api/v1/auth/login`).
- Session persists for station screens (bar/kitchen sign in once a day) (R2).
- Handle inactive-user and invalid-credential states.
- Role-based landing (cashier -> counter, barista -> bar screen, etc.).

## F3. Counter ordering (Cashier) — R15

- Fast order builder for counter staff.
- Capture: guest first name, items, sizes, choices, payment mode.
- Show price changes as choices are picked (server-priced confirmation on submit).
- Target UX: practised cashier can build a 3-drink order in under 25 seconds (R15).
- Show sold-out/unavailable items/choices as disabled (R26).
- Payment mode recorded (CafeTill/card machine remains external in R1.0).

## F4. Table QR ordering (Guest, KP & VMN) — R16, R17

- Mobile-first table flow for Koregaon Park and Viman Nagar only.
- Guest picks items and choices, gives first name, places order.
- Shows order progress per drink: waiting / being made / ready (R17).
- Payment flow depends on open point #1 (before bar or after to server) — UI must support configured mode.
- Lightweight for mid-range phones and slow KP Wi-Fi.

## F5. Bar display screen (Barista) — R19-R23

- One drink per card, ordered by paid time (oldest first).
- Card shows: guest name (large), drink, size, every choice, order time.
- Allergen-removal choices clearly marked (e.g. **DAIRY FREE / OAT MILK**) so they cannot be missed (R20).
- One-tap “Made/Ready” action (R21).
- Live updates via Socket.io (new orders within 2s, no refresh) (R23).
- Reconnect recovery after Wi-Fi drop (catch up missed drinks) (R23).
- Optimized for 15-inch touch monitor.

## F6. Kitchen display screen (Kitchen) — R24

- Shows food tickets only (no drinks), with choices.
- Ordered by paid time.
- One-tap ready action.
- Reconnect catch-up same as bar screen.
- Optimized for Android tablet.

## F7. Pickup screen — R21, R22

- Shows guest names when all items for the order are ready (subject to open point #2 for mixed food+drink orders).
- Distinguishes two guests with same first name waiting at same time (R22) (e.g. token/suffix).
- Clear, glanceable display for counter pickup.

## F8. Sold-out management (Cafe Manager / Head Barista) — R25, R26

- Mark sold out by cafe: whole item or one choice (e.g. oat milk finished).
- Unmark when available again.
- Change reflected immediately in counter and table-QR menus (R26).
- Head Barista can manage across bars; cafe manager manages own cafe.

## F9. Menu/admin management (Administrator / Head Barista)

- Manage cafes, users/roles, active/inactive state (R1, R4).
- Manage items, sizes, per-cafe prices (R5, R11).
- Manage choice groups/options and item attachments (R6-R8).
- Manage allergen flags and allergen-removing choices (R8).
- Manage seasonal windows (R9), inactive items (R10).
- Manage timed price rules / happy hour config (R12).

## F10. Menu import UI (Administrator / Manager as permitted)

- Upload CafeTill export (`KC_ITEMS_MODIFIERS_10DEC.xlsx`).
- Start background import job.
- Show job status and row-by-row report (loaded/corrected/left out) for both sheets (R30).
- Show totals matching 83 item rows and 420 choice rows for the provided file.
- Safe re-run (no duplicates) (R31).

## F11. Day summary / reports (Viewer / Manager / Admin) — R27, R28

- Day summary per cafe: orders, items, takings by payment mode, happy-hour discount given, cancellations with reasons.
- Group view across five cafes.
- Date/outlet filters.
- Closed day is read-only/immutable in effect (R28).
- Viewer is read-only.

## F12. Cancellation flow (Cafe Manager) — R18

- Cancel a drink/order line with required reason.
- If bar has started the drink, require cafe manager role and reason.
- Reason options: guest changed mind, wrong entry, item not available, remake, other (note required).

## F13. Printed outputs (support) — Section 9

UI/support flows must provide data for:
- **Drink sticker (58mm, one per drink):** guest first name large, drink, size, each choice on its own line, allergen mark, order time.
- **Food slip (80mm, kitchen only when screen down):** table/name, items, choices, time.

Formats follow `KettleCrumb_document_formats.pdf`.
