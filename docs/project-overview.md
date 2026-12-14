# Project Overview — TableTurn (Release 1.0)

> Source: Kettle & Crumb Cafes LLP Business Requirements Document (BRD) v1.0  
> Document no: `LV/DEL/BRD/2026-142` | Date: 2026-12-14 | Prepared by: LogicVeda Technologies (Delivery Office)

## 1. Summary

**TableTurn** is the Release 1.0 ordering and bar/kitchen display system for **Kettle & Crumb Cafes LLP (Pune)**. It replaces the current counter-till + paper-sticker + verbal-call workflow with one system for order capture, drink/food routing, live station screens, pickup display, menu/pricing control, and day reporting.

This is an **internship client project** (LogicVeda programme). The BRD is the requirements baseline; the project team owns the design/implementation.

## 2. Client & context

- **Client:** Kettle & Crumb Cafes LLP, Pune (first cafe opened 2019 in Koregaon Park).
- **Outlets (5):** Koregaon Park (KP), Baner, Kothrud, Viman Nagar (VMN), Aundh.
- **Bakery kitchen:** Baner (bakes for all five every morning).
- **Staff:** ~70 total; most baristas are 19–25, many part-time students.
- **Business mix:** ~60% of takings are drinks; nearly every drink is customised.
- **Current pain:** peak counter/bar chaos (23 drinks waiting at 9:10 AM observed at KP), wrong drink handovers, lost/misread choices (including allergen risk), manual happy-hour mistakes, QR menu is only a picture, founder sees numbers a day late.
- **Growth plan:** two more cafes (Hinjewadi, Wakad) by mid-2027; wants one system before then.

## 3. Goals (Release 1.0)

- Every drink reaches the bar screen with the exact choices the guest asked for, and the paid price includes those choices.
- Drinks are made and called in the order they were paid for, by name, without wrong handovers.
- Happy hour applies itself at the right time, to the right drinks, at every cafe.
- Guests at a table in **Koregaon Park and Viman Nagar** can order and see order progress from their phone.
- The full item and choice list from CafeTill is loaded and usable at all five cafes.

## 4. In scope (Release 1.0)

- Cafes, stations (bar, kitchen, bakery display) and staff.
- Items, sizes, and choice groups with prices.
- Happy hour and other timed price rules.
- Counter orders.
- Table-QR orders in **KP and VMN** only.
- Bar screen and kitchen screen.
- Pickup screen with guest names.
- Sold-out control (item or choice, per cafe).
- Day summary per cafe and for the group.
- One-time loading of CafeTill item/modifier export.
- Drink sticker and food slip formats (see `KettleCrumb_document_formats.pdf`).

## 5. Out of scope (Release 1.0)

| Item | Reason |
|---|---|
| Loyalty points and guest app | Release 2 (agreed with founder, 2026-12-11) |
| Taking payment and GST invoicing | CafeTill + card machine stay until March 2027; Release 1.0 records how order was paid |
| Bakery production planning | Done on paper at Baner; not required now |
| Delivery apps | Not required now |

## 6. Users / roles

| Role | Who | Count | Main use |
|---|---|---:|---|
| Administrator | AJ (Aditi Joshi), RM (Rohan Mehta) | 2 | Cafes, users, items, prices, happy hour |
| Cafe Manager | One per cafe | 5 | Sold-out, cancellations, day close |
| Cashier | Counter staff | ~15 | Counter orders |
| Barista | One login per bar screen | 5 | Bar screen |
| Kitchen | One login per kitchen screen | 5 | Kitchen screen |
| Head Barista | SS (Sameer Shaikh) | 1 | All bars; marks items sold out; manages choice groups |
| Viewer | NK (Neha Kulkarni) | 1 | Reports, read-only |

## 7. Key business rules (agreed)

1. Prices in the system **exclude GST**; GST at **5%** is added on the bill.
2. Happy hour: **4:00–6:59 PM, Monday–Friday, 20% off drinks marked for happy hour, at all cafes except Koregaon Park**.
3. Choice prices are added to the size price; percentage discounts apply to the full drink including choices.
4. **One drink per card** on the bar screen, even when a guest orders three of the same drink.
5. Cancellation reasons: `guest changed mind`, `wrong entry`, `item not available`, `remake`, `other` (note needed).
6. **Nothing is deleted.** Items, users and cafes are made inactive.

## 8. Non-functional / operating constraints

- Bar screens: 15-inch touch monitors on a small PC at the bar; kitchen screens: Android tablets.
- Load: KP takes up to **3 orders/min at 9 AM**; group about **1,400 orders/day**.
- Table-QR guests mostly on mid-range phones; KP Wi-Fi is shared and slows on weekend afternoons.
- **Wrong allergen choice is unacceptable** (founder priority).
- Passwords not stored in readable form; access rules enforced on the server.
- A restore from backup demonstrated once.

## 9. Tech stack (Annexure A.1 — fixed)

- Frontend: React 18 + TypeScript
- Backend: Node.js 22 + TypeScript (NestJS)
- DB: PostgreSQL + Prisma
- Cache/queue: Redis + BullMQ
- Realtime: Socket.io
- Infra: Docker, GitHub Actions, hosted on Render

## 10. Timeline (from BRD)

| Date | Milestone |
|---|---|
| 2026-12-16 | Team confirms read of BRD; first client questions |
| 2026-12-19 | Design document submitted (needs written approval before build goes past first slice) |
| 2026-12-22 | First working slice: login, one cafe, one counter order with choices reaching bar screen |
| 2026-12-26 | Client items/choices loaded on test server with row report |
| 2026-12-31 | Counter + table orders, bar/kitchen/pickup, happy hour, sold-out working on test server |
| 2027-01-05 | UAT: client tries test server and sends findings |
| 2027-01-08 to 11 | Client walkthrough (Team Workspace) |
| 2027-01-12 | Release 1.0 and submission |

## 11. Open points (to track)

| # | Point | Owner | Due |
|---:|---|---|---|
| 1 | Table-QR guest pays before order reaches bar, or after to a server? | RM, AJ | 2026-12-19 |
| 2 | When food and drink are in one order, is name called when drink is ready or only when everything is ready? | AJ, SS | 2026-12-19 |
| 3 | Do prices in the item file include GST? | NK | Before loading |
| 4 | Which seasonal items are still on sale? | SS | 2026-12-18 |
| 5 | Can choice groups differ by cafe (Aundh has no almond milk)? | SS | 2026-12-22 |

See `docs/decision-log.md` for recorded decisions.
