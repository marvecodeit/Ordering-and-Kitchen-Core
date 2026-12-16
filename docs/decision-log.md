# Decision Log

Record every client answer that changes the build, with date.

| Date       | Decision                                                                                                                                                            | Source                                           | Impact                                      |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ | ------------------------------------------- |
| 2026-12-11 | Loyalty points / guest app moved to Release 2.                                                                                                                      | Rohan Mehta (Founder)                            | Out of scope for Release 1.0                |
| 2026-12-14 | BRD v1.0 issued (LV/DEL/BRD/2026-142).                                                                                                                              | LogicVeda Delivery Office                        | Baseline requirements for Release 1.0       |
| 2026-12-14 | Matthew Oluwasegun Adenuga is the single point of contact. Questions go as one numbered list; the client answers once a day.                                        | Aditi Joshi, Team Workspace                      | All client messages go through him          |
| 2026-12-15 | Staff sign in with simple login IDs; no email address needed.                                                                                                       | Aditi Joshi, Team Workspace, 15 Dec 4:09 pm (Q1) | Login is login ID and password              |
| 2026-12-15 | Administrators and cafe managers may add and deactivate staff; managers only for their own cafes. Account management by the development team is acceptable for now. | Aditi Joshi, 15 Dec (Q2)                         | No account screen in slice 1                |
| 2026-12-15 | Viewer (Ms. Kulkarni) has read-only access to all cafes.                                                                                                            | Aditi Joshi, 15 Dec (Q3)                         | Viewer role is read-only across all cafes   |
| 2026-12-15 | The first counter order (22 December milestone) gets a separate short design note.                                                                                  | Aditi Joshi, 15 Dec (Q7)                         | Not part of the first-slice design approval |

## Assumptions (not decided by the client; to be confirmed)

| ID  | Date       | Assumption                                                                                           | Source                                                    | Impact on build                                               |
| --- | ---------- | ---------------------------------------------------------------------------------------------------- | --------------------------------------------------------- | ------------------------------------------------------------- |
| A1  | 2026-12-15 | No dedicated account screen in slice 1; the development team adds and switches off users on request. | Aditi Joshi: "not decided on a dedicated screen" (Q2)     | Needs a named person to switch off a leaver the same day (R4) |
| A2  | 2026-12-15 | Sessions last 12 hours for people and until 5 am the next day for bar and kitchen screens.           | Aditi Joshi: not decided yet; asked us to record it (Q4)  | Built as stated                                               |
| A3  | 2026-12-15 | All five cafes may have a bakery display station.                                                    | Aditi Joshi: not decided yet; she will confirm later (Q5) | Seed a bakery display station for all five cafes              |
| A4  | 2026-12-15 | Standard practice for sign-in response time and accessibility until targets are given.               | Aditi Joshi (Q8)                                          | Team sets working targets and labels them as its own          |

## Open points (track until closed)

| No. | Point                                                                                         | Owner  | Due            | Status |
| --- | --------------------------------------------------------------------------------------------- | ------ | -------------- | ------ |
| 1   | Table-QR guest pays before order reaches bar, or after to a server?                           | RM, AJ | 2026-12-19     | Open   |
| 2   | When food and drink are in one order, call name when drink ready or when everything is ready? | AJ, SS | 2026-12-19     | Open   |
| 3   | Do prices in the item file include GST?                                                       | NK     | Before loading | Open   |
| 4   | Which seasonal items are still on sale?                                                       | SS     | 2026-12-18     | Open   |
| 5   | Can choice groups differ by cafe (e.g. Aundh has no almond milk)?                             | SS     | 2026-12-22     | Open   |
