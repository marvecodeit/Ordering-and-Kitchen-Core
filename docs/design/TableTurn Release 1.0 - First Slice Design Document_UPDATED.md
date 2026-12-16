# PROJECT DESIGN DOCUMENT

First Functional Slice

## Document information

| Field           | Detail                                                                                                                   |
| --------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Project name    | TableTurn Release 1.0: Cafe Ordering and Bar Display System for Kettle & Crumb Cafes LLP (BRD LV/DEL/BRD/2026-142, v1.0) |
| Slice name      | First Functional Slice: Companies, Outlets and Login                                                                     |
| Prepared by     | Matthew Oluwasegun ADENUGA                                                                                               |
| Date            | December 16, 2026                                                                                                        |
| Version         | 0.1                                                                                                                      |
| Document status | Draft, for written approval by Ms. Aditi Joshi, Operations Lead                                                          |

## OVERVIEW, SCOPE AND REQUIREMENTS

### 1.0 Project Overview

**Project background.** Kettle & Crumb Cafes LLP opened its first cafe in Koregaon Park in 2019 and now runs five in Pune: Koregaon Park, Baner, Kothrud, Viman Nagar and Aundh. About 70 staff work across them, and a bakery kitchen at Baner supplies all five. Guests order at the counter; about 60 per cent of takings are drinks, and nearly every drink is customised. The founder plans two more cafes, in Hinjewadi and Wakad, by mid-2027 and wants one system for all of them.

**Problem statement.** At peak the bar makes drinks out of order, and choices are lost or misread from the sticker. On 9 December at Koregaon Park the bar had 23 drinks waiting at 9.10 am, two of eleven handovers went to the wrong guest, and one oat-milk latte was made with dairy. Happy hour is missed on about a third of eligible orders. The table-QR menu is only a picture, and the founder sees group numbers a day late.

**Project purpose.** Release 1.0 gives each drink to the bar with exactly the guest's choices and the price paid. Drinks are made and called by name in the order paid. Happy hour applies itself, guests at tables in two cafes can order from their phones, and the existing item list is loaded for all five cafes.

**Intended users.**

| Role          | Who                                | Number   |
| ------------- | ---------------------------------- | -------- |
| Administrator | Ms. Joshi and Mr. Mehta            | 2        |
| Cafe Manager  | One per cafe                       | 5        |
| Cashier       | Counter staff                      | about 15 |
| Barista       | One login per bar screen           | 5        |
| Kitchen       | One login per kitchen screen       | 5        |
| Head Barista  | Mr. Shaikh                         | 1        |
| Viewer        | Ms. Kulkarni (Accounts), read-only | 1        |

### 2.0 First Functional Slice Overview

**Description of the first slice.** The slice sets up Kettle & Crumb as a company in a system built to hold several restaurant companies. It adds the five cafes with their stations, the staff accounts with their roles, and sign in. It also adds the health check. These are two of the ten fixed addresses in Annexure A.3 of the BRD.

**Purpose of the slice.** Every later feature (menu, orders, bar screen, sold-out, reports) must know which company's data it is handling, which cafe it belongs to, and who is asking. This slice puts that in place first.

**Objectives.**

- Hold Kettle & Crumb and its five cafes as separate, inactive-able records.
- Let each staff member sign in with one role and one cafe, or all cafes where the role needs it.
- Make another company's data invisible from the start.
- Let a leaver be switched off the same day.

**Expected outcomes.** Each role can sign in on the test server and sees only what its role and cafe allow. A user of another company cannot see any Kettle & Crumb record. The health check reports the state of the service.

**Reason for prioritising this slice.** Everything else depends on it, and keeping companies apart is hard to add after the data model has grown. The BRD expects the first working slice on the test server on 22 December 2026, and this approval must be on file before the build goes past it.

### 3.0 Scope

#### 3.1 In Scope

**Features to be implemented.**

- The company record for Kettle & Crumb Cafes LLP.
- The five cafes, each with a short code, address, time zone and active status.
- Stations per cafe: bar and kitchen, and bakery display where used.
- Users with a login ID, name, role, cafe or all cafes, station (for screens) and active status.
- Sign in, with sessions for people and for screens.
- Switching a user off, taking effect on their next request.
- Health check.

**Supported functionalities.** Passwords stored as one-way hashes, access rules enforced on the server, "not found" for other companies' records, and nothing deleted (cafes, stations and users are made inactive).

**Expected deliverables.**

- The slice running on the test server.
- Starting data: the company, five cafes with stations, and one test login per role.
- Automated tests for every acceptance criterion in section 7.
- This document, with the client's written approval saved in the project Documents folder.
- Decision log entries for every client answer that changes the build.

#### 3.2 Out of Scope

**Excluded functionalities and features deferred to future slices.**

| Item                                                                    | Where it goes                                                                  |
| ----------------------------------------------------------------------- | ------------------------------------------------------------------------------ |
| Menu, items, sizes, choice groups, prices and loading the CafeTill file | Later slice                                                                    |
| Happy hour and timed prices                                             | Later slice                                                                    |
| Counter and table-QR orders, order status                               | Later slice. The first counter order has its own short design note (section 8) |
| Bar, kitchen and pickup screens, drink sticker and food slip            | Later slice                                                                    |
| Sold-out control                                                        | Later slice                                                                    |
| Day summary and group view                                              | Later slice                                                                    |
| Loyalty points and a guest app                                          | Release 2                                                                      |
| Taking payment and GST invoicing                                        | Not in Release 1.0; CafeTill stays until March 2027                            |
| Bakery production planning, delivery apps                               | Not required now                                                               |
| A dedicated screen for adding and switching off users                   | Not in this slice; the development team does this on request (section 8)       |

### 4.0 System Requirements

#### 4.1 Functional Requirements

**Core functionalities.**

| Ref | Requirement                                                                             | BRD ref          |
| --- | --------------------------------------------------------------------------------------- | ---------------- |
| FR1 | Kettle & Crumb is held as a company; every record belongs to exactly one company.       | R3, A.2          |
| FR2 | The five cafes are cafes of that company, each with stations, and can be made inactive. | 5.1, 11.6        |
| FR3 | Each staff member has one login, one role, and one cafe or all cafes.                   | R1               |
| FR4 | Bar and kitchen screens sign in as their station, once a day.                           | R2               |
| FR5 | A staff member can be switched off and is refused from their next request.              | R4 (should have) |
| FR6 | A request for another company's record returns "not found".                             | A.2              |
| FR7 | Sign in at POST /api/v1/auth/login; health check at GET /api/v1/health.                 | A.3              |

**User actions and interactions.**

- A person enters a login ID and password and submits.
- A bar or kitchen screen signs in once at the start of the day as its station.
- Administrators, and cafe managers for their own cafe only, may add and switch off users. There is no dedicated screen in this slice: the development team does this on their request (section 8).

**System behaviours.**

- The company, role, cafe and station come from the sign-in, never from what the browser sends.
- Administrators, the Head Barista and the Viewer see all cafes; every other role sees only its own cafe.
- Every request is checked against the user's current status, so a switched-off user is refused at once.

**Input and output requirements.**

| Address                 | Input                 | Output                                                                                            |
| ----------------------- | --------------------- | ------------------------------------------------------------------------------------------------- |
| POST /api/v1/auth/login | Login ID and password | Sign-in token with its expiry, and the user's name, role, company, cafe or all cafes, and station |
| GET /api/v1/health      | None                  | Status of the service, database and message store; no company data                                |

**Validation and error handling.**

| Situation                                            | Response                       |
| ---------------------------------------------------- | ------------------------------ |
| Login ID or password missing                         | 400, with the field named      |
| Wrong login ID or wrong password                     | 401, the same message for both |
| User is switched off                                 | 401, same message              |
| 5 wrong attempts in 15 minutes for one login ID      | 429 for the next 15 minutes    |
| Token missing, expired or for a switched-off user    | 401                            |
| Role or cafe not allowed for the action              | 403                            |
| Record belongs to another company, or does not exist | 404, the same answer           |
| Database or message store down                       | Health check returns 503       |

#### 4.2 Non-Functional Requirements

**Performance.** The client has not set a sign-in response-time target; standard practice applies until one is given (section 8). Known load: not more than 50 staff signed in at the same time (BRD section 14).

**Security.** Passwords are stored only as salted one-way hashes. Access rules are enforced on the server. Another company's records are unreachable. Repeated wrong attempts are limited. Nothing is deleted.

**Usability.** Sign in must work on 15-inch touch monitors at the bar and on Android tablets in the kitchen. Most baristas are 19 to 25 and many are part-time students. The client has not set a usability target; standard practice applies until one is given (section 8).

**Accessibility.** The BRD states no accessibility requirement and the client has not set a target; standard practice applies until one is given (section 8).

**Reliability.** Koregaon Park's Wi-Fi is shared with guests and slows on weekend afternoons, so a screen must not need to sign in again during service. Screen sessions last until 5 am the next day (an assumption the client has not yet decided; section 8). A restore from backup is to be demonstrated once for the whole system (BRD section 10).

## DESIGN, IMPLEMENTATION AND VALIDATION

### 5.0 Proposed System Design

#### 5.1 Design Approach

**Proposed solution.** Kettle & Crumb is held as one company in a system that can hold several. Every cafe, station and user belongs to a company, and the server decides what a person may see from their sign-in alone. Staff sign in with a login ID and password. Roles decide what a person may do, and the cafe on their account decides where.

**Design decisions and rationale.**

| Decision                                                                              | Rationale                                                                                                       |
| ------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| The company comes from the sign-in token, never from the request.                     | A person cannot reach another company's data by changing a value in the browser.                                |
| A record of another company is answered "not found".                                  | It does not reveal that the record exists.                                                                      |
| A login ID is unique across the whole installation, and staff use simple login IDs.   | Sign in needs no company field, two people never share an ID, and no email address is needed (client decision). |
| Roles are either tied to one cafe or work across all cafes.                           | Meets R1: administrators and the Head Barista work across cafes.                                                |
| A user's status is checked on every request.                                          | A leaver is refused the same day without waiting for a token to expire.                                         |
| Sessions last 12 hours for people and until 5 am for screens (assumption, section 8). | A screen signs in once a day and does not drop out during service.                                              |
| Users are added and switched off by the development team for now.                     | The client has accepted this; no dedicated account screen is agreed (section 8).                                |
| Cafes, stations and users are made inactive, never deleted.                           | Business rule 6; past records keep their user and cafe.                                                         |
| Times are stored in UTC and shown in India Standard Time.                             | One time zone (BRD section 14), and later timed prices need exact times.                                        |

**System components and responsibilities.**

| Component                         | Responsibility                                                                                                               |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Sign-in screen (React)            | Takes login ID and password; shows errors; keeps the token for the session.                                                  |
| Sign-in service (server)          | Checks credentials, counts failed attempts, issues the token.                                                                |
| Access control (server)           | On every request: verifies the token, re-checks the user is active, applies role and cafe rules, limits data to the company. |
| Company, cafe and station records | Hold the structure the rest of the system hangs on.                                                                          |
| User records                      | Hold login ID, password hash, role, cafe and station.                                                                        |
| Attempt and status store          | Holds the failed-attempt counts and the quick status check.                                                                  |
| Health check                      | Reports whether the service, database and store work.                                                                        |

#### 5.2 Technical Approach

**Relevant technologies.** React 18 with TypeScript for the screens; Node.js 22 with TypeScript for the server; PostgreSQL with Prisma for data; Redis for failed-attempt counts and status checks; Docker, GitHub Actions and Render for build and hosting. BullMQ and Socket.io are not used in this slice.

**Component interactions.** The browser sends the login request to the server. The server reads the user from PostgreSQL, checks the attempt count in Redis, and returns a token. Every later request carries the token; access control reads the company, role and cafe from it and checks the user's status before any data is touched.

**Data handling and storage.**

| Record  | Main fields                                                                                         |
| ------- | --------------------------------------------------------------------------------------------------- |
| Company | name, status                                                                                        |
| Cafe    | company, name, short code, address, time zone, status                                               |
| Station | cafe, type (bar, kitchen, bakery display), status                                                   |
| User    | company, login ID, name, password hash, role, cafe or all cafes, station, status, time switched off |

**Required integrations.** None in this slice. The CafeTill item file is loaded in a later slice.

### 6.0 Functional Workflow

**Entry point or trigger.** A staff member opens the sign-in page, or a bar or kitchen screen starts its day, and submits a login ID and password to POST /api/v1/auth/login.

**User interactions.** The person enters the login ID and password and presses sign in. On success they reach the home screen for their role. On failure they see one message and can try again.

**System processing.**

1. Check that both fields are present.
2. Check the failed attempts for this login ID in the last 15 minutes.
3. Find the user and compare the password with the stored hash.
4. Check that the user is active, and that their cafe and station are active.
5. Issue a token with the user, company, role, cafe, station and expiry.
6. Return the token and the user's profile.
7. On every later request: verify the token, re-check the user is active, apply the role and cafe rules, and limit data to the company.

**Decision points.** Fields present? Under the attempt limit? Credentials match? User active? On later requests: is the action allowed for this role and cafe?

**Expected output.** A token with its expiry and the user's profile; then answers limited to the user's company, role and cafe.

**Alternative and error flows.**

| Situation                          | What happens                                                    |
| ---------------------------------- | --------------------------------------------------------------- |
| Field missing                      | 400; the person is returned to the form                         |
| 5 wrong attempts in 15 minutes     | 429; further attempts refused for 15 minutes                    |
| Wrong login ID or password         | 401 with one message for both; the attempt is counted           |
| User switched off                  | 401 with the same message                                       |
| Token expired                      | 401; the person signs in again (a screen signs in the next day) |
| User switched off during a session | 401 on their next request                                       |
| Role or cafe not allowed           | 403                                                             |
| Record of another company          | 404                                                             |

**Workflow diagram.**

![Sign-in Workflow Diagram](../assets/images/sign-in-workflow.png)

_sign-in workflow · 3 sign-in checks, 1 request check_

A request that fails a check leaves to the right with its error code; only one that passes every check reaches the company’s data.

### 7.0 Acceptance Criteria

**Functional success conditions.**

1. A Kettle & Crumb user signs in and sees only Kettle & Crumb records.
2. A user of a second, test-only company who asks for any Kettle & Crumb record gets "not found" (BRD acceptance point 1).
3. A wrong password and an unknown login ID give the same answer; the sixth attempt within 15 minutes is refused.
4. A cashier at Baner cannot read or change anything at Kothrud; an administrator can.
5. A user switched off in the morning cannot make any request afterwards, even with a token issued earlier.
6. A bar screen signed in at 8 am is still signed in at 6 pm the same day.
7. The health check answers without signing in and shows no company data.

**Expected system behaviour.** Each role sees and does only what its role and cafe allow. The company, role and cafe are never taken from the request. Cafes, stations and users are never deleted.

**Validation criteria.** Each condition above is an automated test that runs on every change. The same conditions are tried by hand on the test server with the test login for each role.

**Definition of completion.**

- All seven conditions pass on the test server.
- The change has been reviewed and merged, and the build and tests pass.
- The client's written approval of this document is received and saved in the project Documents folder.
- Every client answer that changed the build is recorded in the decision log with its date.

### 8.0 Dependencies, Constraints and Risks

**Dependencies.**

- The client's written approval of this document before any build beyond the first slice.
- The client's confirmation of the assumptions and open points under "Unresolved questions" below.
- A test server, with one test login for each role.
- The requirements document (LV/DEL/BRD/2026-142, v1.0) and the client's answers to queries, which are treated as part of the requirements.

**Assumptions.**

- One currency and one time zone (BRD section 14).
- Not more than 50 staff signed in at the same time (BRD section 14).
- Each person has their own login; shared logins are only for bar and kitchen screens.
- Staff sign in with simple login IDs; no email address is needed (client decision).

**Technical and operational constraints.**

- The technology and the ten fixed addresses are set by LogicVeda.
- Nothing is deleted; users, cafes and stations are made inactive.
- Payment and GST invoicing stay outside Release 1.0.
- The first working slice is due on the test server on 22 December 2026.

**Potential risks and mitigation strategies.**

| Risk                                                                         | Mitigation                                                                                                                                   |
| ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Approval arrives late                                                        | Build the slice while waiting, build nothing beyond it, ask for a reply by 21 December, and list it in the Friday status note if still open. |
| The fixed sign-in request differs from what this design assumes              | Confirm the exact request format before the slice is finished.                                                                               |
| A switched-off user stays signed in                                          | Check the user's status on every request; covered by a test.                                                                                 |
| Another company's data leaks through a missed check                          | Apply the company limit in one place for every query; test with a second company.                                                            |
| Shared Wi-Fi at Koregaon Park drops a screen's session                       | Screen sessions last until 5 am, so a screen signs in once a day.                                                                            |
| High turnover of part-time staff                                             | Administrators and cafe managers can ask for a leaver to be switched off the same day.                                                       |
| Switching off depends on the development team while no account screen exists | Name the person responsible, act on the same day, and record each request.                                                                   |

**Unresolved questions.** Ms. Joshi has replied to our first list. Her answers are recorded in the project decision log, and each is shown below with what we do in this slice.

| No. | Topic                                                | Status                                                                                                                               | What we do in this slice                                           |
| --- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| 1   | Staff login                                          | Decided: simple login IDs, no email needed                                                                                           | Login ID and password                                              |
| 2   | Adding and switching off users                       | Decided who: administrators and cafe managers (own cafe only). Assumption: the development team does it for now, no dedicated screen | No account screen; the team adds and switches off users on request |
| 3   | Viewer                                               | Decided: read-only access to all cafes                                                                                               | Viewer role is read-only across all cafes                          |
| 4   | Session length                                       | Open; assumption: 12 hours for people, until 5 am for screens                                                                        | Built as stated; to be confirmed                                   |
| 5   | Bakery display                                       | Open; assumption: all five cafes may have a bakery display station; the client will confirm                                          | A bakery display station is set up for each cafe                   |
| 6   | Server role                                          | Open point                                                                                                                           | No Server role yet; roles are kept as data so one can be added     |
| 7   | First counter order (22 December)                    | Decided: a separate short design note                                                                                                | Not part of this approval                                          |
| 8   | Sign-in response time, ease of use and accessibility | Open; standard practice applies meanwhile                                                                                            | Working targets set by the team and labelled as ours               |
