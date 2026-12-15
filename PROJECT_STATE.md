# SkillSwap --- Project State

**Version:** 1.0\
**Last updated:** 2026-12-15\
**Purpose:** Portable project context for AI assistants and development
handoffs.

## 1. Approved product concept

**SkillSwap** is a browser-based, non-monetary skill-exchange
marketplace.

**Tagline:** Give a skill. Gain a skill.

Users list skills they can teach and skills they want to learn, discover
compatible people, and arrange skill exchanges. No payments are
involved.

## 2. Confirmed requirements

-   Anyone may use the platform; university membership or verification
    is not required.
-   Users register and log in using stored accounts.
-   Each user has offered skills and desired skills.
-   Skills support predefined categories and custom entries.
-   Marketplace supports search and category filtering.
-   Matching supports:
    -   **Reciprocal:** each person offers what the other wants.
        Prioritize these matches.
    -   **Flexible:** at least one direction is compatible.
-   Show why a match was suggested; do not invent percentage scores.
-   Users can send, accept, and reject exchange requests.
-   Dashboard/exchange views show pending, accepted, and completed
    exchanges.
-   Both participants must independently confirm completion before an
    exchange is marked completed.
-   Browser `localStorage` is sufficient for persistence.
-   Responsive, usable interface with validation and loading, empty,
    success, and error states.

## 3. Selected technology stack

-   React
-   Vite
-   JavaScript
-   Plain CSS
-   Browser `localStorage`

No additional framework or UI library has been approved.

## 4. Approved architecture

-   Client-side React single-page application.
-   No separate backend or hosted database is required.
-   `localStorage` stores application data and the current session.
-   Keep UI components, business logic, and storage operations
    separated.
-   Centralize storage access behind reusable service/helper functions.
-   Enforce action ownership and valid exchange state transitions in
    application logic.
-   This is a competition prototype architecture, not production-grade
    secure authentication. Client-side storage and password handling
    must not be represented as server-secure.

## 5. Planned folder structure

``` text
skillswap/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   ├── profile/
│   │   ├── skills/
│   │   ├── matches/
│   │   └── exchanges/
│   ├── pages/
│   ├── services/
│   │   └── storage/
│   ├── logic/
│   ├── styles/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── REQUIREMENTS.md
├── DESIGN.md
├── PROJECT_STATE.md
└── README.md
```

This is a planned organization; adjust only when necessary and keep the
separation of responsibilities.

## 6. Implementation sequence

1.  Initialize project and folder structure.
2.  Install essential dependencies only.
3.  Implement global design tokens and responsive styles.
4.  Build application layout and all required pages.
5.  Implement registration, login, logout, and profile editing.
6.  Implement skill management and marketplace search/filter.
7.  Implement reciprocal/flexible matching and explanations.
8.  Implement exchange request, accept/reject, and dual-confirmation
    flows.
9.  Implement centralized `localStorage` persistence and
    validation/error handling.
10. Test complete user journeys, responsive layouts, and production
    build.
11. Prepare README, GitHub repository, and demo video for submission.

After each major stage: check errors, run the app, verify existing
flows, and update this file honestly.

## 7. Completed tasks

**Initially none recorded in this project-state baseline.**

Do not treat generated plans, prompts, or specifications as implemented
application features. Update this section only after implementation and
verification.

## 8. Pending tasks

-   Initialize/verify the React + Vite project.
-   Install dependencies and confirm the development server starts.
-   Confirm production build succeeds.
-   Implement and verify every mandatory user journey.
-   Verify data persistence after refresh and across separate
    accounts/sessions as applicable.
-   Test reciprocal and flexible matching edge cases.
-   Test request ownership, valid status transitions, and both
    completion confirmations.
-   Test validation, errors, empty/loading/success states, and
    responsive layouts.
-   Write/update setup instructions and prepare GitHub submission and
    demo video.

## 9. Known constraints

-   Competition development window is **2 hours**.
-   Exact remaining time is **unknown / not provided**; update when the
    competition start time or deadline is known.
-   Complete project must be developed during the competition.
-   AI tools, internet, programming languages, frameworks, and standard
    libraries are permitted under the organizer's stated rules.
-   Pre-built projects, copied work, and outside assistance are
    prohibited by the organizer's rules; follow the event's
    interpretation of permitted AI assistance.
-   Submission requires source code on GitHub, setup
    instructions/required files, a repository link, and a demo video
    showing the working app.
-   No secrets or API keys should be committed.
-   Prioritize mandatory working flows over optional polish.

## 10. Important implementation decisions

-   **No payments:** exchanges are non-monetary.
-   **No mandatory AI feature:** matching is deterministic and
    rule-based; no AI API or AI agent is required.
-   **No backend:** `localStorage` is the approved persistence choice.
-   **Open audience:** do not restrict registration to university
    students.
-   **Match priority:** reciprocal matches appear before flexible
    matches.
-   **Completion:** one confirmation means awaiting the other
    participant; only two confirmations mean completed.
-   **No invented scoring:** do not display match percentages without an
    approved formula.
-   **No scope additions:** messaging, calls, scheduling, university
    verification, admin portal, analytics dashboards, notification
    center, payments, and hosted database are out of scope.
-   `REQUIREMENTS.md` is the functional source of truth.
-   `DESIGN.md` is the visual and interaction design source of truth.
-   If a design preference conflicts with a functional requirement,
    follow `REQUIREMENTS.md`.

------------------------------------------------------------------------

## Handoff update rule

At each work session, update **Completed tasks**, **Pending tasks**,
**Known issues**, and **Remaining competition time**. Record only work
that has actually been implemented and verified; clearly label anything
partially implemented or untested.

## 12. Implementation session update — 2026-12-15

### Completed (created, not yet runtime-verified)
- Created the React + Vite project manifest and Vite React configuration.
- Created the planned `src/` directory structure for components, pages, services/storage, logic, styles, assets, and utilities.
- Copied the approved `REQUIREMENTS.md` and `DESIGN.md` into the project root.
- Created the React entry point and initial application shell.
- Added the approved brand palette, Fredoka/DM Sans font loading, responsive desktop sidebar/mobile bottom navigation, focus states, and reduced-motion handling.
- Added a minimal README with setup commands and the localStorage prototype limitation.

### Remaining
- Dependency installation (`npm install`) and runtime/build verification.
- Replace the shell-only page content with the required authentication, overview, marketplace, matches, profile, and exchanges pages.
- Implement centralized localStorage services, validation, deterministic matching, request ownership/state transitions, and dual completion confirmation.
- Test complete user journeys, persistence, responsive layouts, and production build.

### Known issues
- `npm install --no-audit --no-fund` timed out in this environment.
- `npm run build` was attempted and failed because Vite is not installed (`vite: not found`). This is an environment/dependency installation blocker, not a verified application build error.
- The current Get started action opens an informational placeholder only; registration/login are not implemented yet.

### Remaining competition time
- User reports less than one hour remains; exact minutes are unknown.

## 13. Implementation session update — continued

### Completed (implemented; browser verification pending)
- Replaced the static welcome shell with authenticated application views for Overview, Explore Skills, My Matches, My Profile, and My Exchanges.
- Added registration and login using salted PBKDF2 password hashes through Web Crypto; passwords are not stored in plaintext. This remains client-side prototype authentication, not production security.
- Added logout and current-session persistence.
- Added profile editing, optional education, offered/desired skill lists, predefined skill suggestions, custom skills, category assignment, add/remove, and explicit save.
- Added marketplace profile discovery, search, and category filtering using locally stored registered profiles only.
- Added deterministic, case-insensitive reciprocal/flexible matching with reciprocal-first ordering, skill-direction explanations, and self-exclusion.
- Added request creation, pending request views, recipient-only accept/reject checks, and accepted exchange creation.
- Added participant-only completion confirmation. One confirmation produces Awaiting Confirmation; two confirmations produce Completed.
- Added actual-data dashboard summaries, empty states, success feedback, and operation/validation error feedback.
- Added responsive styling for desktop/mobile, visible focus styles, status text labels, and reduced-motion handling.
- Added README setup and prototype security/storage limitations.

### Checks performed
- JavaScript syntax parsing for the JSX entry points passed using the installed TypeScript parser (`tsc` with JSX parsing; no type-check claim).
- Pure matching-logic check passed for reciprocal-first ordering, flexible classification, and self-exclusion.
- `node --check` passed for the storage and skill-logic modules.

### Not verified / remaining
- Browser runtime and visual interaction testing remain pending.
- Dependency installation and production build remain blocked: npm registry DNS lookup failed (`EAI_AGAIN registry.npmjs.org`); `vite` is not installed in this environment.
- Must run `npm install`, `npm run dev`, and `npm run build` on a machine with npm registry access.
- Must test registration/login with two accounts, profile save/refresh, marketplace filtering, reciprocal/flexible matches, request accept/reject ownership, and both completion confirmations in a browser.
- Confirm responsive layout on actual mobile/tablet viewport sizes.
- GitHub push and demo video remain pending.

### Known issues / limitations
- `localStorage` is per-browser and can be edited by the user; data is not shared across devices. Client-side authentication is not production-secure.
- The initial UI has no seeded/demo accounts. Create two accounts in the same browser to test matching and exchange flows.
- The project is implemented but not yet runtime/build verified due unavailable npm registry access in this environment.

### Remaining competition time
- User reports less than one hour remains; exact minutes are unknown.
