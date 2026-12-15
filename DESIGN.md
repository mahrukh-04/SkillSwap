# SkillSwap --- Design Specification

**Document:** `DESIGN.md`\
**Version:** 1.0\
**Status:** Approved visual direction\
**Product:** SkillSwap\
**Tagline:** Give a skill. Gain a skill.

------------------------------------------------------------------------

## 1. Purpose and design principles

This document defines the visual and interaction design for SkillSwap.
It is the design source of truth and must be used alongside
`REQUIREMENTS.md`.

The design may determine how approved functionality is presented, but it
must not add, remove, or alter product functionality.

### Core principles

1.  **Welcoming:** Make skill exchange feel approachable and inclusive.
2.  **Clear:** Users should quickly understand what they can teach, what
    they want to learn, and which exchanges are possible.
3.  **Reciprocal by design:** Make two-way compatibility easy to
    recognize, while clearly distinguishing flexible matches.
4.  **Playful, not childish:** Use expressive color and illustration
    sparingly within a professional interface.
5.  **Functional first:** Visual effects must never obscure information
    or slow down common tasks.
6.  **Consistent:** Reuse the same components, spacing, interaction
    patterns, and status language throughout the application.

------------------------------------------------------------------------

## 2. Overall design direction

### Direction: Playful Modern Creative Marketplace

SkillSwap combines: - A clean, modern web-app structure. - Soft
retro-modern colors. - Editorial-style typography and hierarchy. -
Rounded cards and restrained dark outlines. - Small hand-drawn
illustrations and a recognizable exchange motif.

The interface should feel like a creative learning community, not a
corporate analytics dashboard or a generic AI-generated admin template.

### Product personality

  -----------------------------------------------------------------------
  Attribute                           Design expression
  ----------------------------------- -----------------------------------
  Welcoming                           Warm ivory surfaces, friendly copy,
                                      approachable forms

  Creative                            Lavender, coral, yellow accents and
                                      occasional illustrations

  Trustworthy                         Clear statuses, readable
                                      typography, consistent controls

  Collaborative                       Two-way exchange symbol and paired
                                      skill presentation

  Simple                              Focused pages, limited decoration,
                                      obvious primary actions
  -----------------------------------------------------------------------

### Visual restraint

-   Do not use large decorative gradients or animated backgrounds.
-   Do not add decorative charts, statistics, or activity indicators
    that are not supported by actual product data.
-   Do not use illustrations where a simple icon or text is clearer.
-   Do not use color as the only way to communicate a match or exchange
    status.

------------------------------------------------------------------------

## 3. Visual identity

### Brand name and tagline

**SkillSwap**\
**Give a skill. Gain a skill.**

### Logo direction

Use a simple wordmark with a compact two-way exchange symbol. The symbol
may use interlocking or opposing arrows to represent giving and
receiving knowledge.

The logo must remain legible: - In the desktop navigation. - In compact
mobile navigation. - At small favicon-like sizes, if an app icon is
needed.

Do not create a complex mascot or a detailed illustration as the primary
logo.

### Signature visual motif

A two-way arrow/exchange motif is the brand's signature visual element.
Use it selectively in: - The logo. - Reciprocal match indicators. -
Exchange cards. - Small explanatory illustrations.

Do not place the motif on every card or beside every label.

### Illustration style

Use a consistent family of simple hand-drawn illustrations: - Dark,
clean outlines. - Mostly unfilled or light-filled interiors. - Small
accents in yellow, lavender, or coral. - Friendly scenes related to
teaching, learning, and collaboration.

Illustrations are most useful in empty states and selected
onboarding/authentication areas. They must not replace text instructions
or controls.

------------------------------------------------------------------------

## 4. Color system

### Primary palette

  -----------------------------------------------------------------------
  Token                   HEX                     Intended use
  ----------------------- ----------------------- -----------------------
  Lavender                `#C2B1D8`               Brand atmosphere,
                                                  selected sections,
                                                  occasional large
                                                  surface

  Warm Ivory              `#F8F7F2`               Main application
                                                  background

  Coral                   `#F15B43`               Primary actions and
                                                  important interactive
                                                  emphasis

  Sunshine Yellow         `#FFD451`               Small highlights and
                                                  match emphasis

  Playful Purple          `#BE91ED`               Secondary accents and
                                                  selected visual details

  Ink Black               `#191919`               Main text, icons, and
                                                  selected outlines
  -----------------------------------------------------------------------

### Supporting palette

  Token           HEX         Intended use
  --------------- ----------- -----------------------------------------
  White           `#FFFFFF`   Cards, forms, and elevated surfaces
  Pale Lavender   `#EDE7F5`   Soft match or section backgrounds
  Soft Peach      `#FBE9E2`   Secondary warm surface
  Soft Mint       `#DCEFE5`   Supporting positive visual accent
  Muted Grey      `#777777`   Secondary text and metadata
  Border Grey     `#EAE8E2`   Subtle dividers and neutral borders
  Success         `#27845D`   Successful actions and completed status
  Warning         `#B77927`   Pending or attention-required status
  Error           `#C34D54`   Validation and operation errors

### Color usage rules

-   Warm Ivory and White should dominate the application.
-   Lavender is a supporting brand surface, not the background of every
    page.
-   Coral is reserved for primary actions and important interactive
    emphasis.
-   Yellow is a highlight, not a large body-text background.
-   Playful Purple is a secondary accent.
-   Ink Black provides strong readable text and selected outlines.
-   Use Success, Warning, and Error consistently for status
    communication.
-   Avoid placing small white text on pale yellow or pale lavender.
-   Check actual text/background combinations for WCAG contrast; adjust
    implementation where needed without changing the brand palette's
    role.

### Semantic status presentation

Status must include a text label and may include an icon or color: -
Pending: label plus warning treatment. - Accepted/active: label plus an
appropriate neutral or positive treatment. - Rejected: label plus error
treatment. - Awaiting Confirmation: explicit text explaining whose
confirmation is still required, where that information is available. -
Completed: label plus success treatment.

Do not rely on color alone.

------------------------------------------------------------------------

## 5. Typography

### Font family

  Role                      Typeface
  ------------------------- ----------
  Display headings          Fredoka
  Body and interface        DM Sans
  Buttons and form labels   DM Sans
  Numeric emphasis          Fredoka

Use suitable local/system fallbacks if the preferred fonts cannot load.
Font loading must not block the application from rendering.

### Type hierarchy

  Text role                Desktop size   Mobile size Weight
  ---------------------- -------------- ------------- ----------
  Hero/display heading        48--56 px     34--38 px 600--700
  Page heading                    30 px         25 px 600--700
  Section heading                 21 px         19 px 600--700
  Card heading                    17 px         16 px 600
  Body text                       15 px         14 px 400
  Form label                  13--14 px     13--14 px 600
  Supporting text             12--13 px     12--13 px 400--500

### Typography rules

-   Use Fredoka selectively for display headings and short numeric
    emphasis.
-   Use DM Sans for paragraphs, form controls, navigation, buttons,
    labels, and metadata.
-   Keep body line lengths comfortable and avoid dense text blocks.
-   Do not use all-caps for long labels or headings.
-   Maintain clear differences between page titles, section headings,
    card titles, and supporting information.

------------------------------------------------------------------------

## 6. Spacing, sizing, and layout system

Use a consistent spacing scale based on 4 px:

  Token          Value
  ------------ -------
  `space-1`       4 px
  `space-2`       8 px
  `space-3`      12 px
  `space-4`      16 px
  `space-5`      20 px
  `space-6`      24 px
  `space-8`      32 px
  `space-10`     40 px
  `space-12`     48 px
  `space-16`     64 px

These are design tokens, not additional product requirements.

### Layout guidance

-   Use a centered content region with a comfortable maximum width.
-   Keep page content aligned to a consistent horizontal grid.
-   Use generous spacing between major page sections and tighter spacing
    within related controls.
-   Avoid unnecessary nested cards.
-   Keep forms narrow enough to scan and complete comfortably.
-   Allow skill tags to wrap naturally.
-   Prevent horizontal scrolling at supported viewport sizes.

### Shape and elevation

-   Use rounded corners consistently: approximately 8--12 px for
    controls and 12--18 px for cards and larger surfaces.
-   Use thin neutral borders for most cards.
-   Use dark outlines selectively for signature or high-emphasis
    components.
-   Use subtle shadows only to establish elevation or hover feedback.
-   Avoid heavy shadows, excessive borders, and inconsistent corner
    radii.

------------------------------------------------------------------------

## 7. Navigation design

### Application areas

The approved authenticated navigation contains: - Overview - Explore
Skills - My Matches - My Exchanges - My Profile - Log out

### Desktop

Use a persistent left navigation area or a compact horizontal
navigation, depending on the implemented layout. Whichever pattern is
selected must be consistent across authenticated pages.

Recommended sidebar grouping:

**Workspace** - Overview - Explore Skills - My Matches - My Exchanges

**Account** - My Profile - Log out

The current page must have a clear active state using a restrained
lavender surface or another accessible active indicator.

### Header

The authenticated page header may show: - Current page title. -
Breadcrumb where useful. - Account/avatar access.

A search control belongs on the Explore Skills page where it supports
the approved marketplace search. Do not introduce a separate global
search feature unless it is already part of the approved implementation
requirements.

Do not add a standalone notification center.

### Mobile

Use a compact bottom navigation for: - Home/Overview - Explore -
Matches - Exchanges

Keep Profile and Log out accessible through the account control. Ensure
bottom navigation does not cover page content or primary actions.

------------------------------------------------------------------------

## 8. Page-by-page layouts

### 8.1 Login

**Purpose:** Allow an existing registered user to sign in.

**Layout:** - Warm ivory page background. - Centered white form card. -
SkillSwap wordmark and exchange symbol. - Friendly heading and short
supporting text. - Clearly labeled email and password fields. - Primary
coral Login button. - Link to Registration.

**States:** - Default form. - Focused fields. - Invalid/missing input. -
Incorrect credentials. - Submitting state. - Successful login
transition.

Do not add social login, third-party authentication, or password-reset
workflows unless separately approved in product requirements.

### 8.2 Registration

**Purpose:** Create a stored user account.

**Layout:** - Same visual structure as Login. - Clear heading and
concise explanation. - Required fields clearly identified. - Optional
education information only if included in the approved requirements. -
Primary coral Create Account button. - Link to Login.

**States:** - Empty form. - Focused fields. - Validation errors. -
Duplicate account/email error where applicable. - Submitting state. -
Successful registration.

Do not add university verification.

### 8.3 Dashboard / Overview

**Purpose:** Give the signed-in user a useful overview of their
SkillSwap activity.

**Layout order:** 1. Welcome heading. 2. Profile/skill summary. 3.
Offered and desired skill summaries. 4. Match overview. 5. Exchange
activity summary.

Use actual stored data only. Do not invent totals, percentages,
engagement metrics, or activity.

**Empty state:** If the user has not added skills or has no
matches/exchanges, explain the relevant next step and provide a link to
the existing page/action that addresses it.

### 8.4 Explore Skills

**Purpose:** Discover other users and their offered/desired skills.

**Layout:** 1. Page heading and short explanatory text. 2. Search input.
3. Category filter. 4. Responsive user/profile card grid.

**Profile card content:** - User name. - Optional education information,
when present. - Offered skill tags. - Desired skill tags. - View profile
or other already-approved profile action.

Use one column on mobile, two on tablet, and up to three on desktop
where space allows.

Search and category filtering must operate on real marketplace data. Do
not show fabricated users as if they were registered users.

### 8.5 My Matches

**Purpose:** Explain compatible skill-exchange partners.

**Layout order:** 1. Page heading and concise explanation of matching.
2. Reciprocal matches section. 3. Flexible matches section.

**Reciprocal match card:** - Clear Reciprocal Match label. - Relevant
offered and desired skills from both users. - Short explanation of why
the match is reciprocal. - Existing action to view the profile or send
an exchange request.

**Flexible match card:** - Clear Flexible Match label. - Show the
compatible direction. - Explain that the reverse direction is not
necessarily satisfied. - Existing action to view the profile or send an
exchange request, as supported by the approved workflow.

Reciprocal matches must be prioritized over flexible matches. Do not
display arbitrary compatibility percentages or unsupported scores.

### 8.6 My Profile

**Purpose:** View and edit the current user's profile and skills.

**Layout:** - Profile heading and personal information section. -
Optional education information, if provided. - Offered Skills section. -
Desired Skills section. - Clear edit/save controls.

Use rounded skill tags with restrained color variation. Make it visually
obvious which skills are offered and which are desired.

Support predefined categories and custom skills as specified by the
product requirements. Do not imply a skill has been saved until the save
operation succeeds.

### 8.7 My Exchanges

**Purpose:** Manage exchange requests and accepted/completed exchanges.

**Layout:** - Page heading. - Incoming requests. - Outgoing requests. -
Accepted/active exchanges. - Completed exchanges.

Use clear status labels and distinguish actions according to the current
request/exchange state.

**Incoming pending request:** Show the sender and relevant exchange
details, with Accept and Reject actions.

**Outgoing pending request:** Show recipient and pending status. Do not
display recipient-only actions.

**Accepted exchange:** Explain that both participants must confirm
completion.

**First confirmation:** Show an Awaiting Confirmation state. Make clear
that the other participant's confirmation is still required.

**Both confirmations:** Show Completed state.

Do not add messaging, scheduling, or session-management controls.

### 8.8 Profile detail

If the implementation presents a separate profile-detail view as part of
the approved marketplace journey, use the same profile-card visual
language and show only stored profile information and skills. Do not add
unapproved profile fields or social features.

------------------------------------------------------------------------

## 9. Reusable UI components

Build reusable components rather than duplicating styles and interaction
logic.

### Brand and navigation

-   `SkillSwapLogo`
-   `ExchangeSymbol`
-   `AppNavigation`
-   `PageHeader`
-   `AccountControl`

### Profile and skill

-   `ProfileCard`
-   `SkillTag`
-   `SkillList`
-   `ProfileSummary`

### Matching

-   `MatchCard`
-   `ReciprocalMatchCard`
-   `FlexibleMatchCard`
-   `MatchTypeLabel`
-   `MatchExplanation`

### Exchanges

-   `ExchangeCard`
-   `RequestCard`
-   `StatusBadge`
-   `CompletionConfirmation`

### Forms and feedback

-   `FormField`
-   `TextInput`
-   `PasswordInput`
-   `Select/CategoryFilter`
-   `Button`
-   `ModalDialog`, only where needed by an approved interaction
-   `ToastMessage`
-   `InlineError`
-   `EmptyState`
-   `LoadingSkeleton`

Components must accept data and callbacks through clear props.
Components should not contain duplicated business rules; matching and
exchange state transitions belong in the appropriate application logic
layer.

------------------------------------------------------------------------

## 10. Buttons and interaction styles

### Button hierarchy

**Primary** - Coral background. - High-contrast text. - Used for the
main action on a page or form.

**Secondary** - White or pale lavender background. - Ink text and subtle
border. - Used for supporting actions.

**Tertiary** - Text or low-emphasis control. - Used for navigation or
non-destructive secondary actions.

**Destructive** - Error-colored treatment. - Used for rejection or other
destructive actions where appropriate. - Must be clearly labeled and not
confused with the primary action.

### Button states

Every button must have: - Default. - Hover. - Keyboard focus. -
Pressed. - Disabled. - Loading, when an operation is in progress.

Buttons must communicate their action clearly. Do not use decorative
buttons that do nothing.

### Interaction behavior

-   Provide immediate visual feedback after user actions.
-   Disable or guard duplicate submissions while an operation is being
    processed.
-   Keep focus visible.
-   Do not make an entire card clickable if it contains multiple
    independent actions unless the interaction is unambiguous.
-   Use confirmation dialogs only where the action warrants confirmation
    and the approved workflow permits it.

------------------------------------------------------------------------

## 11. Forms, cards, tables, and data presentation

### Forms

-   Place labels above inputs.
-   Keep labels visible; do not rely on placeholders as labels.
-   Mark required fields clearly.
-   Put validation messages close to the relevant field.
-   Preserve entered values after recoverable validation errors.
-   Use appropriate input types for email and password.
-   Provide clear submit feedback.

### Cards

Use cards for: - User profiles. - Matches. - Exchange requests and
exchanges. - Dashboard summaries.

Cards should have a clear content hierarchy: identity/title, relevant
skills or details, status, and available action.

Do not nest cards unnecessarily.

### Tables

The approved product does not require data tables as a primary
interaction pattern. Prefer responsive cards for marketplace users,
matches, and exchanges. If a compact table is used internally for a
narrow presentation, it must remain readable and usable on mobile; do
not introduce table-based functionality as a new feature.

### Charts and visualizations

No charts are required by the approved product functionality. Do not add
decorative charts, fake analytics, fabricated metrics, or chart
libraries solely for visual effect.

Use simple labels, skill tags, and status indicators to communicate the
actual data.

------------------------------------------------------------------------

## 12. Loading, empty, success, and error states

### Loading

-   Use small skeleton placeholders for cards or sections when data is
    being loaded.
-   Keep the page structure stable while loading.
-   Use a clear loading indicator for form submission.
-   Avoid unnecessary full-page loading screens for local operations.

### Empty

Every relevant empty state should: - Explain what is currently absent. -
Use a short, friendly message. - Include one relevant action where one
exists. - Use a small illustration only when it improves comprehension.

Examples: - No skills added: prompt the user to add offered or desired
skills through the profile. - No matches: explain that no compatible
partners are currently available and point to existing
profile/marketplace actions. - No requests: explain that there are no
pending requests. - No exchanges: point to Explore Skills or My Matches.

### Success

-   Show a concise confirmation after successful save, registration,
    login, request, acceptance/rejection, or completion confirmation.
-   Use a toast or inline status message.
-   Ensure important state changes remain visible in the relevant page,
    not only in a temporary toast.

### Error

-   Use clear, actionable language.
-   Place field errors beside the relevant field.
-   Show operation-level errors near the affected component or form.
-   Do not expose passwords, password hashes, internal stack traces, or
    sensitive implementation details.
-   Do not silently swallow failed operations.
-   If local persistence fails, explain that the change could not be
    saved and avoid displaying it as successfully persisted.

------------------------------------------------------------------------

## 13. Responsive behavior

### Breakpoint guidance

Use responsive CSS breakpoints appropriate to the chosen implementation.
Suggested layout targets:

  -----------------------------------------------------------------------
  Viewport                            Layout behavior
  ----------------------------------- -----------------------------------
  Small mobile                        Single-column content and bottom
                                      navigation

  Large mobile                        Single-column cards with more
                                      horizontal breathing room

  Tablet                              Compact navigation and two-column
                                      card grids where space permits

  Desktop                             Full navigation and wider
                                      multi-column content
  -----------------------------------------------------------------------

These are layout guidelines, not separate functional requirements.

### Responsive rules

-   Marketplace cards: one column on mobile, two on tablet, up to three
    on desktop.
-   Match cards: one column on mobile; two columns where there is
    sufficient room.
-   Dashboard: multi-column on desktop, reduced columns on tablet,
    stacked on mobile.
-   Profile sections: stacked on narrow screens.
-   Exchange actions: stack vertically on narrow screens.
-   Skill tags wrap and never force horizontal scrolling.
-   Forms use full available width within a readable maximum width.
-   Mobile navigation must not obscure content or actions.
-   Maintain usable spacing and touch targets on touch devices.

------------------------------------------------------------------------

## 14. Accessibility

Follow practical WCAG 2.1 AA-oriented design practices.

-   Use semantic headings in logical order.
-   Associate every form control with a visible label.
-   Ensure keyboard access to navigation, forms, dialogs, and actions.
-   Provide a visible focus indicator.
-   Use meaningful accessible names for icon-only controls.
-   Provide text labels alongside status colors and icons.
-   Maintain sufficient color contrast for text and controls.
-   Do not use color as the sole indicator of match type or exchange
    status.
-   Keep text readable at browser zoom.
-   Respect reduced-motion preferences.
-   Ensure interactive targets are comfortably sized; aim for
    approximately 44 × 44 CSS pixels where practical.
-   Provide useful error messages that identify how to correct an input.
-   Do not use illustrations as the only way to convey important
    information.

------------------------------------------------------------------------

## 15. Animation and transition guidelines

Animations should support feedback and orientation, not decoration.

### Allowed subtle transitions

  -----------------------------------------------------------------------
  Interaction                         Suggested treatment
  ----------------------------------- -----------------------------------
  Button hover/press                  Approximately 150 ms color/position
                                      feedback

  Card hover                          Slight elevation or shadow change

  Navigation active state             Short color/background transition

  Modal appearance                    Gentle fade and slight scale

  Toast appearance                    Short entrance/exit transition

  Expand/collapse, if used by an      Short height/opacity transition
  existing component                  
  -----------------------------------------------------------------------

### Motion restrictions

-   No animated page backgrounds.
-   No parallax.
-   No constant looping decorative animation.
-   No excessive bounce or overshoot.
-   Do not animate large layout regions unnecessarily.
-   Respect `prefers-reduced-motion`.
-   Keep transitions fast enough that they do not delay user actions.

------------------------------------------------------------------------

## 16. Design and implementation boundaries

The design must preserve the approved product functionality and
architecture.

### Confirmed product behavior to preserve

-   Registered accounts with login/logout.
-   User profiles with offered and desired skills.
-   Predefined skill categories and custom skills.
-   Marketplace search and category filtering.
-   Reciprocal and flexible matching.
-   Reciprocal matches prioritized over flexible matches.
-   Match explanations.
-   Send, accept, and reject exchange requests.
-   Dashboard visibility for pending, accepted, and completed exchanges.
-   Both participants must confirm completion before an exchange becomes
    completed.
-   Browser `localStorage` persistence.

### Architecture constraints

-   React + Vite frontend.
-   Plain CSS for styling.
-   Browser `localStorage` as the approved persistence mechanism.
-   No separate backend is required by the approved SRS.
-   No external AI integration is required.
-   Do not add unnecessary dependencies.

### Explicitly out of scope

Do not introduce the following through design or implementation: -
Payments, money transfers, or paid subscriptions. - Messaging, chat,
voice, or video calls. - Calendar synchronization or session
scheduling. - University verification or an admin portal. - Native
mobile applications. - Hosted external database or third-party
authentication. - AI agents, AI chatbots, or AI-based matching. -
Analytics dashboards or unsupported performance metrics. - Notification
center or other unapproved destinations.

------------------------------------------------------------------------

## 17. Design acceptance checklist

The interface is visually ready for functional testing when:

-   [ ] The SkillSwap identity and tagline are consistently represented.
-   [ ] The lavender, ivory, coral, yellow, purple, and ink palette is
    used consistently.
-   [ ] Fredoka and DM Sans are applied according to the typography
    hierarchy.
-   [ ] Navigation is consistent across authenticated pages.
-   [ ] Login and registration share a coherent visual pattern.
-   [ ] Dashboard presents actual user data only.
-   [ ] Marketplace search and category filters are visually clear and
    usable.
-   [ ] Reciprocal matches are visually prioritized over flexible
    matches.
-   [ ] Match cards explain the relevant compatibility.
-   [ ] Profile editing clearly separates offered and desired skills.
-   [ ] Exchange states and available actions are clearly distinguished.
-   [ ] Dual completion confirmation is understandable.
-   [ ] Loading, empty, success, and error states are designed.
-   [ ] Layouts work on mobile, tablet, and desktop.
-   [ ] Keyboard focus and text contrast are usable.
-   [ ] Motion is subtle and respects reduced-motion settings.
-   [ ] No unapproved features, fake metrics, or decorative charts are
    introduced.

------------------------------------------------------------------------

## 18. Relationship to other project documentation

-   `REQUIREMENTS.md` is the single source of truth for product
    functionality and behavior.
-   `DESIGN.md` is the single source of truth for visual identity,
    layout, and interaction presentation.
-   If a visual design choice appears to conflict with a functional
    requirement, `REQUIREMENTS.md` takes precedence.
-   Any change to approved functionality must be explicitly reviewed and
    approved before implementation.

**End of document.**
