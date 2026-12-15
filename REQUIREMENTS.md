# SkillSwap --- Product Requirements

**Document:** `REQUIREMENTS.md`\
**Version:** 1.0\
**Status:** Approved product baseline\
**Purpose:** Single source of truth for product functionality and
implementation scope

> This document records confirmed SkillSwap requirements. Where a detail
> has not been approved, it is explicitly marked **Not specified**
> rather than filled in by assumption. The visual design system is
> documented separately and does not add product functionality.

------------------------------------------------------------------------

## 1. Product Name and Overview

**Product name:** SkillSwap

**Product statement:** A community-driven platform where anyone can
teach what they know and learn what they do not, without spending money.

SkillSwap is a responsive browser-based application that allows
registered users to list skills they can offer, list skills they want to
learn, discover other users, identify compatible skill-exchange
partners, and manage exchange requests through completion.

A user can act as both a teacher and a learner. The product does not
require users to be university students.

## 2. Problem Statement

People may have useful skills they can teach but lack money or
opportunities to learn other skills or obtain help with them. People who
want to learn from peers may struggle to find someone whose offered
skills align with what they want to learn.

SkillSwap addresses this problem by providing a shared marketplace of
user profiles and skills, matching people based on offered and desired
skills, and supporting a structured exchange-request and completion
process. Skill exchange is non-monetary.

## 3. Target Audience

The platform is open to people who have skills to teach and skills they
want to learn. The audience can include:

-   University and college students.
-   School students.
-   Self-taught learners.
-   Freelancers and independent learners.
-   Other people interested in peer-to-peer skill exchange.

University enrollment is **not** a requirement. Education information
may be included as optional profile information; university verification
is not required.

## 4. Product Objectives

1.  Allow users to create accounts and maintain skill profiles.
2.  Let users list skills they offer and skills they want to learn.
3.  Make skill discovery possible through a searchable, filterable
    marketplace.
4.  Recommend compatible exchange partners using reciprocal and flexible
    matching.
5.  Prioritize reciprocal matches over flexible matches.
6.  Let users send, accept, and reject exchange requests.
7.  Give users a dashboard for pending, accepted/active, and completed
    exchanges.
8.  Require both participants to confirm completion before an exchange
    becomes completed.
9.  Keep the exchange non-monetary.
10. Provide a responsive and user-friendly browser experience.

## 5. User Roles

### 5.1 Registered User

There is one account type: **Registered User**.

A registered user can: - Register, log in, and log out. - Create and
update their profile. - Add and remove offered skills. - Add and remove
desired skills. - Explore and search the skill marketplace. - View
reciprocal and flexible matches. - Send exchange requests. - Accept or
reject incoming requests. - View their exchange statuses. - Confirm
completion of an accepted exchange.

A user may be the person offering a skill in one exchange and the
learner in another. There are no separate teacher and learner account
roles.

### 5.2 Guest / Unauthenticated Visitor

The application provides registration and login entry points. The exact
set of pages or marketplace information available before login is **not
specified**. Do not assume guest access to protected user data.

## 6. Complete User Journeys

### 6.1 Registration and First Use

1.  A visitor opens the application.
2.  The visitor chooses registration.
3.  The visitor enters the required registration information.
4.  The application validates the submitted information.
5.  The application creates the account and stores the account record.
6.  The user signs in or continues into the authenticated application
    according to the implemented registration flow.
7.  The user can create or complete their profile by adding offered and
    desired skills.

The exact registration fields beyond the account information necessary
for registration are **not specified**.

### 6.2 Login and Logout

1.  A registered user opens the login page.
2.  The user enters their account credentials.
3.  The application validates the credentials against the locally stored
    account data.
4.  On success, the application establishes the current local session
    and displays the authenticated application.
5.  The user can log out.
6.  Logout clears the current session from the active application state.

### 6.3 Profile and Skill Management

1.  The user opens My Profile.
2.  The user views their profile information.
3.  The user edits permitted profile information.
4.  The user adds one or more offered skills.
5.  The user adds one or more desired skills.
6.  The user can remove skills from either list.
7.  The application saves the changes and makes the updated skill
    profile available to marketplace and matching features.

Skills must support predefined categories and custom skill entries.

### 6.4 Marketplace Discovery

1.  The user opens Explore Skills / the marketplace.
2.  The application displays available user profiles and their relevant
    skill information.
3.  The user enters a search term to find skills or profiles.
4.  The user applies a category filter.
5.  The application displays results consistent with the search and
    selected filter.
6.  The user can inspect a profile and its offered and desired skills.

The exact search ranking, pagination, sorting options, and category
catalogue are **not specified**.

### 6.5 Match Discovery

1.  The application compares the current user's offered and desired
    skills with other users' profiles.
2.  The application excludes the current user from their own matches.
3.  The application identifies reciprocal matches.
4.  The application identifies flexible matches.
5.  Reciprocal matches are presented before flexible matches.
6.  The application explains why a profile qualifies as a match and
    identifies the match type.
7.  The user can inspect a suggested match and initiate an exchange
    request.

**Reciprocal matching rule**

For users A and B, a reciprocal match exists when:

-   At least one skill offered by A is desired by B; **and**
-   At least one skill offered by B is desired by A.

In set notation:

`A.offeredSkills ∩ B.desiredSkills ≠ ∅`\
and\
`B.offeredSkills ∩ A.desiredSkills ≠ ∅`

**Flexible matching rule**

A flexible match exists when at least one of the two directions is
satisfied:

-   `A.offeredSkills ∩ B.desiredSkills ≠ ∅`, **or**
-   `B.offeredSkills ∩ A.desiredSkills ≠ ∅`

A flexible match is not reciprocal unless both directions are satisfied.
Reciprocal matches must be ranked/displayed ahead of flexible matches.

The application must not show an invented numerical compatibility
percentage. No approved scoring formula exists.

### 6.6 Send and Respond to an Exchange Request

1.  A user opens a compatible profile or match.
2.  The user initiates an exchange request.
3.  The application records the sender, recipient, relevant matching
    skills, match type, creation time, and pending status.
4.  The request appears as an incoming request for the recipient and an
    outgoing request for the sender.
5.  The recipient can accept or reject the request.
6.  An accepted request creates or activates an exchange record.
7.  A rejected request is marked rejected and is not treated as an
    active exchange.

### 6.7 Complete an Exchange

1.  Both participants can see the accepted exchange.
2.  After the skill exchange has taken place, one participant confirms
    completion.
3.  The exchange remains awaiting confirmation because only one
    participant has confirmed.
4.  The other participant independently confirms completion.
5.  Only after both confirmations does the exchange become Completed.
6.  The completed exchange is shown in the completed-exchanges area.

One participant's confirmation alone must never mark the exchange as
completed.

### 6.8 Dashboard and Exchange Tracking

1.  A logged-in user opens the dashboard or exchange area.
2.  The application shows the user's relevant skill/profile summary.
3.  The application summarizes pending requests, accepted/active
    exchanges, and completed exchanges.
4.  The user can navigate to the relevant request or exchange and take
    the action available for its status.

No fabricated statistics or sample activity may be presented as real
user activity.

------------------------------------------------------------------------

## 7. Functional Requirements

The following requirements define the mandatory functional baseline.

### FR-01 --- User Registration

**Requirement:** The system shall allow a visitor to create a registered
user account.

**Inputs:** Registration information and credentials. Exact field list
and field constraints beyond basic validity are not specified.

**Output:** A stored user account and an appropriate success or
validation response.

**Acceptance criteria:** - A valid registration creates an account
record. - Invalid or incomplete required input is rejected with a useful
message. - Existing account data is not silently overwritten by another
registration. - Passwords are not stored as plaintext; the account model
stores a password hash.

### FR-02 --- User Login

**Requirement:** The system shall allow a registered user to log in
using their credentials.

**Inputs:** Account identifier and password/credential fields as defined
by the registration implementation.

**Output:** An authenticated local application session on successful
login, or an error message on failure.

**Acceptance criteria:** - Correct credentials establish the current
session. - Incorrect credentials do not establish a session. - The user
receives a clear error without exposing sensitive account information.

### FR-03 --- User Logout

**Requirement:** The system shall allow an authenticated user to log
out.

**Output:** The current session is cleared and authenticated-only
views/actions are no longer available through the active session.

**Acceptance criteria:** - Logout clears the current session. - The
application returns to an unauthenticated state. - A logged-out user
cannot continue using authenticated actions without logging in again.

### FR-04 --- Profile Management

**Requirement:** The system shall allow a registered user to create and
update their profile.

**Inputs:** User profile information. Name is part of the user record;
education is optional. Other profile attributes are not specified.

**Output:** A saved profile associated with the current user.

**Acceptance criteria:** - A user can view their own profile. - A user
can update their permitted profile information. - Profile data is
associated with the correct user. - Optional education information can
be absent.

### FR-05 --- Offered Skill Management

**Requirement:** The system shall allow a user to add and remove skills
they offer.

**Inputs:** A selected predefined skill or a custom skill entry.

**Output:** Updated offered-skills list on the user's profile.

**Acceptance criteria:** - A user can add an offered skill. - A user can
remove an offered skill. - Predefined and custom skills are supported. -
Updated skills persist and are used by marketplace and matching
features.

### FR-06 --- Desired Skill Management

**Requirement:** The system shall allow a user to add and remove skills
they want to learn.

**Inputs:** A selected predefined skill or a custom skill entry.

**Output:** Updated desired-skills list on the user's profile.

**Acceptance criteria:** - A user can add a desired skill. - A user can
remove a desired skill. - Predefined and custom skills are supported. -
Updated skills persist and are used by marketplace and matching
features.

### FR-07 --- Skill Marketplace

**Requirement:** The system shall provide a marketplace where users can
discover other users and their skill profiles.

**Output:** A collection of user/profile entries showing relevant
offered and desired skills.

**Acceptance criteria:** - Marketplace entries represent stored user
profiles. - Each entry provides enough information to understand the
user's offered and desired skills. - The current user is not presented
as their own exchange partner. - Empty marketplace results are
communicated clearly.

### FR-08 --- Marketplace Search

**Requirement:** The system shall allow users to search marketplace
entries by skill or related searchable profile content.

**Inputs:** Search text.

**Output:** Marketplace results matching the search.

**Acceptance criteria:** - Entering a search term updates or filters the
displayed results. - Clearing the search restores the unfiltered
results, subject to any active category filter. - No-result searches
show an appropriate empty state. - Exact matching, fuzzy matching,
ranking, and debounce behavior are not specified.

### FR-09 --- Marketplace Category Filtering

**Requirement:** The system shall allow users to filter marketplace
skills by category.

**Inputs:** A selected predefined category, or the all-categories state.

**Output:** Marketplace entries consistent with the selected category.

**Acceptance criteria:** - A user can select a category. - The displayed
results respect the selected category. - The user can return to all
categories. - The category catalogue is predefined by the
implementation; the approved category names are not specified. - Custom
skills remain supported; their category behavior must not be invented
beyond the selected data model.

### FR-10 --- Reciprocal Skill Matching

**Requirement:** The system shall identify reciprocal matches using the
two-direction skill intersection rule.

**Inputs:** Current user's offered and desired skills and other users'
offered and desired skills.

**Output:** Reciprocal match records or views identifying the compatible
users and matching skills.

**Acceptance criteria:** - A match is reciprocal only when both
directions have at least one skill intersection. - A user is never
matched with themselves. - Reciprocal matches are prioritized above
flexible matches. - The application identifies the relevant matching
skills. - No numerical score is required.

### FR-11 --- Flexible Skill Matching

**Requirement:** The system shall identify flexible matches when at
least one direction of skill compatibility is satisfied.

**Inputs:** Current user's offered and desired skills and other users'
offered and desired skills.

**Output:** Flexible match records or views, separate from reciprocal
matches.

**Acceptance criteria:** - A match qualifies when at least one direction
has a non-empty intersection. - A one-direction match is classified as
flexible, not reciprocal. - A match satisfying both directions is
classified as reciprocal. - Flexible matches appear after reciprocal
matches.

### FR-12 --- Match Explanation

**Requirement:** The system shall explain why a suggested user is a
match and show the match type.

**Output:** Match type (reciprocal or flexible) and the relevant skill
compatibility explanation.

**Acceptance criteria:** - The match type is visible. - The matching
skill direction(s) are understandable. - A flexible match does not imply
that the reverse direction is satisfied when it is not. - No unsupported
percentage or score is displayed.

### FR-13 --- Create Exchange Request

**Requirement:** A registered user shall be able to send an exchange
request to a compatible user.

**Inputs:** Recipient and relevant match/exchange information.

**Output:** A pending exchange-request record.

**Acceptance criteria:** - The request records sender and recipient. -
The request records relevant matching skills and match type. - The
initial request status is Pending. - The request appears in the sender's
outgoing requests and recipient's incoming requests. - A user cannot
send a request to themselves.

### FR-14 --- Accept Exchange Request

**Requirement:** The recipient shall be able to accept a pending
incoming request.

**Input:** A pending request belonging to the current recipient.

**Output:** The request becomes Accepted and an associated exchange
becomes active.

**Acceptance criteria:** - Only the recipient of the pending request can
accept it. - A successfully accepted request is no longer pending. - An
associated exchange record is created or activated. - The exchange
appears in the relevant active/accepted view.

### FR-15 --- Reject Exchange Request

**Requirement:** The recipient shall be able to reject a pending
incoming request.

**Input:** A pending request belonging to the current recipient.

**Output:** The request status becomes Rejected.

**Acceptance criteria:** - Only the recipient of the pending request can
reject it. - A rejected request is not treated as an active exchange. -
The updated status is reflected in the relevant request view.

### FR-16 --- Exchange Dashboard and Status Tracking

**Requirement:** The system shall provide a dashboard or exchange area
showing pending requests, accepted/active exchanges, and completed
exchanges.

**Output:** Current user's exchange information grouped or identified by
status.

**Acceptance criteria:** - Pending requests can be identified. -
Accepted/active exchanges can be identified. - Completed exchanges can
be identified. - Status displayed by the interface agrees with stored
exchange/request state. - Empty states are shown when a status group has
no records.

### FR-17 --- Dual Completion Confirmation

**Requirement:** An accepted exchange shall become Completed only after
both participants independently confirm completion.

**Inputs:** Completion confirmation from participant A and participant
B.

**Output:** Exchange status of Awaiting Confirmation after the first
confirmation, and Completed after the second confirmation.

**Acceptance criteria:** - Either participant can confirm their own
completion. - The first confirmation records that participant's
confirmation but does not complete the exchange. - The exchange is shown
as awaiting the other participant's confirmation after the first
confirmation. - The exchange becomes Completed only when both
confirmation flags are true. - A participant cannot confirm on behalf of
the other participant. - Completion state persists.

------------------------------------------------------------------------

## 8. Non-Functional Requirements

### NFR-01 --- Usability

The application shall provide a clear, user-friendly interface for
profile creation, skill discovery, matching, and exchange management.

### NFR-02 --- Responsiveness

The browser application shall adapt to desktop, tablet, and mobile
screen sizes. The interface shall avoid horizontal overflow and keep
controls usable on smaller screens.

### NFR-03 --- Readability and Accessibility

Text and controls shall remain readable. Interactive controls shall have
clear states and labels. Status must not be communicated through color
alone. Keyboard focus should be visible.

### NFR-04 --- Performance

The application shall remain responsive for the intended competition
prototype and its locally stored data. No specific response-time or
scale target has been approved.

### NFR-05 --- Data Persistence

Account, profile, skill, request, exchange, and session-related data
shall persist using browser localStorage as approved, subject to the
browser's storage behavior.

### NFR-06 --- Consistency and Integrity

The application shall keep displayed state consistent with stored data.
Request ownership, exchange participation, and dual-confirmation rules
shall be enforced by application logic.

### NFR-07 --- Maintainability

The implementation shall use reusable UI components and keep
presentation, business logic, and data handling reasonably separated.

### NFR-08 --- Compatibility

The product is a browser-based responsive web application. A specific
browser support matrix has not been approved.

### NFR-09 --- Security Limitation Disclosure

The application shall not store plaintext passwords. However,
localStorage and client-side authentication are not equivalent to
server-enforced production security. This limitation must be documented;
the prototype must not be represented as production-secure
authentication.

### NFR-10 --- Error Feedback

Validation and operational errors shall be communicated clearly and
without exposing passwords, hashes, or other sensitive credential data.

------------------------------------------------------------------------

## 9. Input and Output Specifications

### 9.1 Inputs

  -----------------------------------------------------------------------
  Area                    Input                   Notes
  ----------------------- ----------------------- -----------------------
  Registration            Account details and     Exact fields and
                          credentials             constraints not
                                                  specified

  Login                   Account identifier and  Must be checked against
                          password                stored account data

  Profile                 Name and optional       No additional mandatory
                          education; other        attributes specified
                          approved profile fields 
                          if defined              

  Offered skills          Predefined or custom    Can be added or removed
                          skill                   

  Desired skills          Predefined or custom    Can be added or removed
                          skill                   

  Marketplace search      Search text             Searches marketplace
                                                  content

  Marketplace filter      Skill category          Predefined category
                                                  list

  Exchange request        Recipient and           Created from a
                          compatible match        compatible user/match
                          context                 

  Request response        Accept or reject action Recipient only

  Completion              Participant's own       Both participants
                          confirmation            required
  -----------------------------------------------------------------------

### 9.2 Outputs

  -----------------------------------------------------------------------
  Area                                Output
  ----------------------------------- -----------------------------------
  Authentication                      Success/session state or
                                      validation/error feedback

  Profile                             Saved profile details

  Skill management                    Updated offered and desired skill
                                      lists

  Marketplace                         Searchable and filterable
                                      user/profile entries

  Matching                            Reciprocal and flexible matches,
                                      with matching explanation

  Requests                            Pending, accepted, or rejected
                                      request status

  Exchanges                           Accepted/active, awaiting
                                      confirmation, or completed status

  Dashboard                           Summary of pending requests, active
                                      exchanges, and completed exchanges

  Validation                          Clear field-level or action-level
                                      error messages where applicable
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 10. Data Validation Rules

The following rules are required to preserve the approved behavior.
Exact limits not approved by the product owner remain unspecified.

1.  Required registration inputs must be present before account
    creation.
2.  Registration must not silently overwrite an existing account.
3.  Login must only establish a session when the submitted credentials
    match a stored account.
4.  A profile must be associated with a valid user record.
5.  Offered and desired skills must be stored in their respective lists.
6.  Skill entries must identify whether they are predefined or custom,
    and support category association where applicable.
7.  Matching must compare the user's offered skills with the other
    user's desired skills, and vice versa.
8.  A user must not match with themselves.
9.  A reciprocal match requires both skill directions; a flexible match
    requires at least one.
10. A request must have a valid sender and recipient and must not be
    self-directed.
11. Only the intended recipient may accept or reject a pending request.
12. Only a participant in an accepted exchange may submit their own
    completion confirmation.
13. Completion must not be set until both participants have confirmed.
14. Invalid or unavailable actions must not silently mutate stored
    state.

**Not specified:** Minimum/maximum password length, password complexity,
name character limits, email verification, custom-skill character
limits, duplicate-skill normalization rules, maximum skills per profile,
and exact category catalogue. Do not invent these as approved product
rules.

------------------------------------------------------------------------

## 11. Backend and Database Requirements

### 11.1 Approved Architecture

-   Product type: responsive browser-based web application.
-   Approved frontend implementation choice: React with Vite.
-   Styling: plain CSS.
-   Persistence: browser localStorage.
-   A separate backend is **not required** for the approved prototype.
-   A hosted database is **not required**.
-   Do not silently replace localStorage with a backend or remote
    database.

React + Vite is the confirmed implementation stack choice. It does not
change the product's approved data/persistence requirements.

### 11.2 Logical Data Model

The following logical records describe the approved data needs. They do
not require a particular database engine or serialization format.

#### Users

  Field            Purpose
  ---------------- ----------------------------------
  `id`             Unique user identifier
  `name`           User's name
  `email`          Account email/identifier
  `passwordHash`   Hashed password; never plaintext
  `education`      Optional education information
  `createdAt`      Account creation timestamp

#### Profiles

  Field             Purpose
  ----------------- --------------------------------
  `userId`          Associated user
  `offeredSkills`   Skills the user can offer
  `desiredSkills`   Skills the user wants to learn
  `updatedAt`       Last profile update timestamp

#### Skills

  Field        Purpose
  ------------ -------------------------------------
  `id`         Skill identifier
  `name`       Skill name
  `category`   Skill category
  `isCustom`   Whether the skill is custom-created

#### Exchange Requests

  Field              Purpose
  ------------------ --------------------------------
  `id`               Request identifier
  `senderId`         User who sent the request
  `receiverId`       Intended recipient
  `matchingSkills`   Skills relevant to the match
  `matchType`        Reciprocal or flexible
  `status`           Pending, Accepted, or Rejected
  `createdAt`        Request creation timestamp

#### Exchanges

  -----------------------------------------------------------------------
  Field                               Purpose
  ----------------------------------- -----------------------------------
  `id`                                Exchange identifier

  `requestId`                         Associated request

  `participantA`                      First participant

  `participantB`                      Second participant

  `status`                            Accepted, Awaiting Confirmation, or
                                      Completed

  `participantAConfirmed`             First participant's completion
                                      confirmation

  `participantBConfirmed`             Second participant's completion
                                      confirmation

  `updatedAt`                         Last exchange update timestamp
  -----------------------------------------------------------------------

#### Current Session

A current-session record/state identifies the currently authenticated
local user. Exact token/session structure is not specified.

### 11.3 Data Handling

-   Persist the approved logical records in localStorage.
-   Associate profile data with the correct user.
-   Centralize storage access rather than scattering raw localStorage
    operations throughout UI components.
-   Keep matching and exchange-state rules in reusable business logic.
-   Handle missing, malformed, or unavailable stored data without
    crashing the application.
-   Do not include secrets or API keys in source code or browser
    storage.

### 11.4 Security and Prototype Limitations

Client-side localStorage is accessible to the browser environment and
can be modified by the user. Client-side password hashing does not
provide the security guarantees of server-side authentication. The
prototype must not claim production-grade account security,
authorization, or data protection.

------------------------------------------------------------------------

## 12. AI Integration Requirements

**No AI integration is required or approved for the current product
baseline.**

-   Matching is deterministic and rule-based using the approved
    skill-intersection rules.
-   No AI chatbot, agent, embedding model, external AI API, or
    AI-generated matching score is required.
-   Do not add an AI dependency or external AI service.
-   Do not label deterministic matching as AI-powered.

------------------------------------------------------------------------

## 13. Error Handling

The application shall provide understandable feedback for at least the
following situations:

  -----------------------------------------------------------------------
  Situation                           Required behavior
  ----------------------------------- -----------------------------------
  Missing required registration input Prevent submission and identify the
                                      invalid/missing input

  Registration conflicts with an      Show an account-creation error; do
  existing account                    not overwrite the existing account

  Incorrect login credentials         Show a generic login failure; do
                                      not create a session

  Invalid or missing profile data     Prevent invalid save and explain
                                      the issue

  Empty marketplace search results    Show a no-results state

  No matching users                   Show a no-matches state with an
                                      appropriate route back to discovery

  Request action on a non-pending     Reject the invalid state transition
  request                             and preserve data

  Non-recipient attempts to           Reject the action
  accept/reject                       

  Non-participant attempts to confirm Reject the action
  completion                          

  Only one participant has confirmed  Keep the exchange in Awaiting
                                      Confirmation

  Stored data is missing or malformed Handle safely and provide a
                                      recoverable application state where
                                      possible

  Unexpected application error        Show a user-friendly message; do
                                      not expose sensitive implementation
                                      details
  -----------------------------------------------------------------------

Success feedback should be provided when important user actions
complete, such as saving a profile, sending a request,
accepting/rejecting a request, or confirming completion.

------------------------------------------------------------------------

## 14. Acceptance Criteria Summary

A release meets the mandatory product baseline only when the following
end-to-end checks pass:

1.  A new user can register and the account is persisted.
2.  The registered user can log in and log out.
3.  The user can create/update a profile.
4.  The user can add and remove offered skills.
5.  The user can add and remove desired skills.
6.  Predefined and custom skills are supported.
7.  Marketplace entries show actual stored profiles and their skills.
8.  Search and category filtering change marketplace results.
9.  A reciprocal match is found when both skill directions intersect.
10. A flexible match is found when only one direction intersects.
11. Reciprocal matches appear before flexible matches.
12. A user is never matched with themselves.
13. Match explanations accurately describe the matching direction(s).
14. A user can send an exchange request to another compatible user.
15. The recipient can accept a pending request.
16. The recipient can reject a pending request.
17. Accepted exchanges appear as active/accepted.
18. Pending, active, and completed records are visible in the exchange
    dashboard/area.
19. The first completion confirmation changes the exchange to Awaiting
    Confirmation, not Completed.
20. The second participant's confirmation changes the exchange to
    Completed.
21. Data remains available after a page refresh within the same browser
    storage context.
22. The application remains usable on desktop, tablet, and mobile
    layouts.
23. Errors and empty states are understandable and do not cause invalid
    state changes.

------------------------------------------------------------------------

## 15. Out-of-Scope Functionality

The following are explicitly outside the approved product scope:

-   Monetary transactions, payments, payment gateways, or paid
    subscriptions.
-   Real-time messaging, chat, voice calls, or video calls.
-   Calendar synchronization or automated session scheduling.
-   Complex AI agents, AI chatbots, AI matching, or AI-generated scores.
-   University enrollment verification.
-   An administrator portal or university administration system.
-   A native mobile application.
-   Complex analytics.
-   A hosted external database or mandatory backend service.
-   Third-party authentication providers.
-   Any feature not confirmed in the approved SRS.

The following are also not specified and must not be treated as approved
requirements without a product decision: reviews/ratings, user
reporting, blocking, notifications center, availability scheduling,
profile verification, public leaderboards, and social/community feeds.

------------------------------------------------------------------------

## 16. Approved Visual Design Reference

The visual design is a presentation specification, not a source of
additional functional requirements.

**Direction:** Playful Modern Creative Marketplace --- soft
retro-modern, editorial, welcoming, and restrained.

**Core colors:**

  Name              HEX         Intended use
  ----------------- ----------- -------------------------------------------
  Lavender          `#C2B1D8`   Brand atmosphere and selected backgrounds
  Warm Ivory        `#F8F7F2`   Main application background
  Coral             `#F15B43`   Primary actions
  Sunshine Yellow   `#FFD451`   Highlights
  Playful Purple    `#BE91ED`   Secondary accents
  Ink Black         `#191919`   Text, outlines, and icons

**Typography:** - Headings: Fredoka. - Body and UI: DM Sans.

The interface may use a simple two-way exchange motif, hand-drawn
illustrations, rounded cards, controlled dark outlines, subtle shadows,
and restrained transitions. These are visual treatments only; they do
not authorize new pages, data, or interactions.

------------------------------------------------------------------------

## 17. Change Control and Unspecified Decisions

This document is the functional baseline. Implementation must not
silently add, remove, or reinterpret requirements.

Where this document says **Not specified**, the implementation should
choose the smallest reasonable behavior needed to support an already
approved requirement, document the implementation choice, and avoid
presenting that choice as a newly approved product requirement.

Any change to product functionality, matching rules, persistence
architecture, user roles, or out-of-scope items requires an explicit
product-owner decision and an update to this document.

**End of requirements document.**
