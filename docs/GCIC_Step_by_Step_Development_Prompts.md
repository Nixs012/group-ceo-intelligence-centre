# Group CEO Intelligence Centre (GCIC)

## Step-by-Step Development Prompt Pack

**Purpose:** This document is the controlled development roadmap for
building GCIC as a working multi-company management and
business-intelligence platform for a group of eight companies.

Use the prompts **in order**, one milestone at a time. Give only the
current milestone prompt to Antigravity. Review its report and test the
result before moving to the next prompt. Do not ask Antigravity to
implement several milestones at once.

------------------------------------------------------------------------

## 1. Project baseline and working rules

### Project details

-   **Project:** Group CEO Intelligence Centre (GCIC)
-   **Local path:**
    `C:\Users\Nixon\Documents\group-ceo-intelligence-centre`
-   **GitHub:**
    `https://github.com/Nixs012/group-ceo-intelligence-centre`
-   **Current branch at roadmap creation:** `security/next-react-phase1`
-   **Known foundation commit:** `6d49094`
-   **Frontend:** Next.js 15.5.29, React 19.2.9, TypeScript, Tailwind
    CSS 4 (configuration/styling still needs verification)
-   **Backend:** NestJS, TypeScript, REST API, Swagger/OpenAPI
-   **Database:** PostgreSQL 16, Drizzle ORM
-   **Development:** npm workspaces and Docker Compose
-   **Existing workspace layout:** `apps/web`, `apps/api`,
    `packages/shared`, `infra/docker`, `docs`, `scripts`


## Visual quality standard — applies to the entire product

GCIC must feel like a premium, polished enterprise intelligence product, not a generic admin template. The visual experience should be memorable, refined, responsive and fast. “Beautiful and animated” means purposeful motion and excellent interaction design—not excessive movement or decoration.

### Design direction

Use a distinctive executive-intelligence visual language:
- Dark, deep navy foundation (`#0D111A`) with layered surfaces (`#161B26`) and restrained teal (`#00A896`) as the primary accent.
- Strong information hierarchy, generous but efficient spacing, consistent typography, precise alignment and clear data visualization.
- A cohesive design system for color, type scale, spacing, radius, borders, elevation, focus rings, chart styles, icon sizes and component states.
- Premium dashboard composition: clear executive priorities, readable KPIs, useful comparisons, elegant tables, charts with legends/tooltips, and meaningful empty states.
- Use subtle gradients, soft highlights, restrained glass effects or texture only where they improve hierarchy. Avoid clutter, excessive neon, overused glassmorphism, giant empty hero areas and generic template styling.
- Use a consistent icon family already present in the project where possible. Do not mix unrelated icon styles.
- Make desktop excellent first, while ensuring tablet and mobile layouts are genuinely usable.

### Motion and animation standard

Use motion to communicate state, hierarchy and cause/effect:
- Smooth page and panel transitions.
- Carefully staggered entrance for dashboard content where it helps orientation.
- Subtle hover, press, focus and selection feedback.
- Animated chart entry and data transitions that do not distort values or mislead.
- Polished dropdowns, sidebars, dialogs, tabs, toasts and notification states.
- Loading skeletons and progress indicators for real asynchronous work.
- Respect `prefers-reduced-motion`; provide reduced or no motion when requested by the operating system.
- Avoid animation that delays access to information, loops continuously without purpose, flashes, causes layout shifts or harms performance.
- Keep motion short and restrained. Use a consistent easing/duration system rather than arbitrary timings.
- Ensure keyboard interaction, visible focus, screen-reader labels and contrast remain correct.
- Never use animation to imply that synthetic figures are live or verified.

Do not add a new animation dependency automatically. First inspect what is already installed. Prefer CSS transitions/keyframes for simple effects. If a motion library is proposed, explain its value, bundle impact, accessibility behavior and licensing, then wait for approval before adding it.

### Visual acceptance criteria

Every milestone that changes the UI must be checked at desktop and mobile sizes. Review:
- Layout consistency and alignment.
- Typography, contrast and readability.
- Loading, empty, error, success and disabled states.
- Keyboard navigation and visible focus.
- Reduced-motion behavior.
- Animation smoothness and absence of layout shift.
- Charts and financial figures remain accurate and understandable.
- No console errors, broken images, placeholder links or dead navigation.

Do not claim the interface is “beautiful”, “premium” or “complete” based only on a successful build. Include screenshots or browser evidence where the available development tools support it.

## Installed creative skills and plugins — use selectively and deliberately

The installed Adobe creative connector and skills can improve the visual identity and asset quality. Use them where they materially help GCIC; do not force every plugin into the application or introduce unnecessary cost.

### Recommended use

1. **Adobe Firefly Boards** — Create and maintain a GCIC visual direction/mood board containing the approved palette, typography direction, dashboard references, chart styling, icon direction and approved illustrative assets. Keep it as a design reference, not as a substitute for the coded application.
2. **Adobe Fonts** — Research and preview suitable professional UI font families and pairings. Choose a highly readable interface family with clear numeric forms. Confirm licensing/availability and provide sensible system-font fallbacks. Do not add font files or remote font dependencies without checking project policy, performance and licensing.
3. **Adobe Stock Search and License** — Use only when the product genuinely needs licensed illustrations, photography or other visual assets. Prefer abstract, restrained assets suitable for a serious enterprise analytics product. License assets before using them. Do not add decorative stock imagery to data-heavy screens just to fill space.
4. **Adobe Express / Design from Template** — Use for optional project collateral such as a presentation, product one-pager, onboarding guide or launch material. Do not use an Express template as a replacement for implementing the actual responsive web interface.
5. **Adobe Photoshop / Firefly editing skills** — Use when a specific approved image needs cleanup, cropping, background removal or consistent treatment. Do not edit or invent company logos, identities or brand assets without source material/approval.
6. **Adobe Mockups** — Use only if the project later needs product presentation images for a proposal, portfolio or demonstration. These mockups are not the running application.
7. **Automations / other installed plugins** — Consider them in the notifications and workflow milestone only after requirements are clear. For external integrations, first discover whether a suitable connector exists, check its permissions and data handling, and obtain approval before connecting company accounts or transmitting real business data.

### Tool and access boundaries

- The Adobe skills/connectors available in ChatGPT are not automatically available inside Antigravity or the local code editor. The assistant should use connected Adobe tools directly when a design asset or research task calls for them, then hand approved assets/specifications to the coding workflow. Antigravity must not pretend it used a plugin it cannot access.
- Before using any Adobe connector tool, follow that skill's required initialization and workflow. Respect template-selection checkpoints, licensing requirements and any user confirmation steps.
- Do not upload confidential company records, customer data, employee data, financial statements, credentials or source code to a creative service.
- Never use unlicensed stock assets or fonts.
- Keep generated assets in a documented project asset directory with clear filenames, source/license notes and intended use.
- Do not create or save a persistent Firefly Board or external asset unless the user has approved the specific deliverable.
- Prefer project-specific design decisions over plugin usage for its own sake.

### Shared instruction for Antigravity

When a milestone changes the UI, follow the GCIC visual quality standard above. Inspect available project dependencies and assets first. Use approved design references and supplied assets; do not invent real company branding. Implement the design in the actual application, not merely in a static mockup. Preserve accessibility, responsiveness, performance and reduced-motion support.

### Product principles

1.  GCIC is initially a **management and intelligence layer** over the
    companies' existing systems. It is not intended to replace
    accounting, POS, payroll or other specialist systems.
2.  Support manual data entry and controlled CSV/Excel imports first.
    Add integrations progressively.
3.  Start with eight placeholder companies named **Company 01** through
    **Company 08**. Do not invent real company names, industries,
    employees, customers, transactions or performance figures.
4.  Clearly label all demonstration records and dashboard figures as
    **synthetic demonstration data**. Never present synthetic figures as
    actual company performance.
5.  Use KES as the initial display currency, but design currency and
    financial-period settings to be configurable.
6.  Keep financial calculations on the backend and use exact
    decimal/numeric handling. Do not use JavaScript floating-point
    arithmetic for authoritative financial calculations.
7.  Preserve traceability. Approved financial records should be
    corrected or reversed with an audit trail, not silently overwritten
    or deleted.
8.  Enforce role permissions and company access on the backend. Hiding a
    button in the frontend is not authorization.
9.  Build a modular monolith. Do not introduce microservices without a
    clear, justified need.
10. Keep AI recommendations out of the initial financial control path.
    AI may later explain verified data and suggest actions, but must not
    approve transactions or make irreversible changes.

### Non-negotiable safety rules for every prompt

-   Inspect the current branch, Git status, staged changes, modified
    files and untracked files before editing.
-   Preserve all existing user changes. Never discard, reset, overwrite
    or reformat unrelated dirty files.
-   Do not run `git reset --hard`, `git clean`, destructive database
    commands, or remove Docker volumes.
-   Do not drop, recreate, truncate or seed over an existing database.
-   Do not run migrations against the existing database unless the
    current milestone explicitly requires a reviewed, additive migration
    and the user has approved it.
-   Before any database migration, inspect the migration, confirm the
    target database, take/verify a backup and explain the
    rollback/recovery plan. Stop if the database target is uncertain.
-   Never expose secrets, passwords, tokens, connection strings or
    personal data in reports or commits.
-   Do not commit or push unless explicitly requested.
-   Do not upgrade unrelated dependencies as part of a feature
    milestone.
-   If the requested work conflicts with existing changes or
    architecture, stop and report the conflict instead of guessing.
-   At the end, report changed files, commands run, test results,
    database impact and outstanding issues.

### Current known baseline and open technical items

The project foundation has previously had a working dashboard, NestJS
API, PostgreSQL connection, health endpoint and Swagger. The API health
endpoint was tested at `/api/v1/health`; PostgreSQL used host port
`5433`, database `gcic`, user `gcic`, and Docker container
`gcic-postgres`. Confirm these values from current configuration rather
than assuming they have not changed.

The foundation previously passed five automated tests (two API and three
frontend), TypeScript checks, lint and a workspace production build.
These results are historical; rerun the relevant checks before relying
on them.

The Next/React upgrade was performed on branch
`security/next-react-phase1` without a commit or push. The working tree
contained intentional uncommitted work. Next 15.5.29 includes a nested
PostCSS 8.4.31 dependency with outstanding audit advisories.
Investigation found no current GCIC user-controlled CSS processing path,
so practical exposure was assessed as low for the current application,
but not zero. Do not claim the dependency is fully secure. Do not
attempt an unapproved override or force an upgrade. Revisit the
dependency issue in a separate security task after product foundation
work or when a patched supported release is available.

------------------------------------------------------------------------

# Development sequence

## Milestone 1 --- Frontend foundation, styling and navigation

**Goal:** Establish a consistent, usable application shell before adding
authentication or business workflows.

### Antigravity prompt

> We are resuming development of the Group CEO Intelligence Centre
> (GCIC).
>
> **Project location:**
> `C:\Users\Nixon\Documents\group-ceo-intelligence-centre`
>
> **GitHub:** `https://github.com/Nixs012/group-ceo-intelligence-centre`
>
> **Current branch at roadmap creation:** `security/next-react-phase1`
>
> **Known baseline:** Next.js 15.5.29, React 19.2.9, NestJS API,
> PostgreSQL 16, Drizzle ORM, npm workspaces, existing dashboard and
> eight placeholder companies. The foundation previously had five
> automated tests.
>
> **Objective:** Resume product development. Do not spend this task
> upgrading dependencies.
>
> **Task 1 --- Inspect** 1. Inspect the current Git branch and working
> tree. 2. Identify all staged, modified and untracked files. 3. Read
> the existing project documentation and architecture. 4. Inspect the
> dashboard, layouts, navigation and styling configuration. 5. Verify
> whether Tailwind CSS 4 is correctly configured and whether utility
> classes are compiled and rendered. 6. Identify missing frontend
> foundation features.
>
> **Task 2 --- Frontend foundation**
>
> Prepare a reusable frontend shell that is visually exceptional, polished and purpose-built for an executive intelligence platform. Apply the Visual quality standard and motion requirements in this document. Implement the real responsive interface—not just a static mockup. Inspect existing dependencies before proposing any new package.
>
> Prepare a reusable frontend shell that can support: - Executive
> Command Centre - Company Portfolio - Financial Intelligence - Revenue
> Intelligence - Sales Management - Customer Management - Workforce
> Management - Operations Management - Strategic Planning - Risk
> Management - Reports and Analytics - Data Integrations -
> Notifications - User and System Administration
>
> Establish: - Professional sidebar navigation - Top navigation/header -
> Company selection control (visual placeholder only; no access-control
> logic yet) - User profile area (visual placeholder only) -
> Notifications area - Responsive layouts - Reusable dashboard cards and
> page containers - Consistent typography, spacing and colors - Loading,
> empty and error states
>
> **Design direction:** Professional enterprise management platform.
> Dark navy `#0D111A`, panel `#161B26`, primary teal `#00A896`. Use
> clean typography and restrained accent colors.
>
> Do not invent real company names, industries, financial figures or
> business performance. Keep Company 01--08 and clearly label all
> demonstration data as synthetic.
>
> **Task 3 --- Quality** Run existing frontend tests, API tests,
> TypeScript checks, lint and production build. Report warnings
> separately from errors.
>
> **Protection rules** - Preserve all existing user changes. - Do not
> reset Git or discard dirty files. - Do not delete or recreate the
> PostgreSQL database or Docker volume. - Do not run migrations or
> change database schemas. - Do not upgrade Next.js, React, NestJS,
> Drizzle or other dependencies. - Do not introduce authentication or
> business logic yet. - Do not commit or push. - If a proposed change
> conflicts with existing work, stop and report it.
>
> **Final report:** Explain what you inspected and changed; list files
> created/modified; show Tailwind verification; report tests, lint,
> TypeScript and build; list remaining issues; confirm database and
> existing user changes were preserved. Implement only what is necessary
> for this milestone.

### Completion gate

Do not proceed until the app shell renders correctly, navigation works,
responsive layout is checked, Tailwind styling is verified, and the
existing quality checks pass or all failures are understood and
documented.

------------------------------------------------------------------------

## Milestone 2 --- Authentication and session foundation

**Goal:** Add secure user sign-in and session lifecycle without yet
implementing the full business permission matrix.

### Antigravity prompt

> Implement **Milestone 2: Authentication and Session Foundation** for
> GCIC.
>
> First inspect the current repository, branch, dirty worktree, API
> structure, database schema and existing frontend shell. Preserve all
> existing work.
>
> **Scope** 1. Design and implement secure login and logout. 2. Add
> secure password hashing using a maintained password-hashing library
> already in the project where suitable; if a new dependency is needed,
> justify it before adding it. 3. Implement server-managed sessions with
> secure, HttpOnly, SameSite cookies and appropriate production cookie
> settings. 4. Add session expiry, logout invalidation and safe handling
> of expired sessions. 5. Add login validation, generic authentication
> errors, rate limiting or a documented plan if rate limiting belongs at
> the deployment layer. 6. Add password-change capability for an
> authenticated user. 7. Provide a safe initial administrator
> provisioning method that does not hard-code credentials or expose a
> public registration route. 8. Protect authenticated application routes
> and provide a clean sign-in screen. 9. Document environment variables
> and local setup without placing secrets in source control.
>
> **Security requirements** - Never store plaintext passwords. - Never
> return password hashes, session secrets or sensitive authentication
> fields from APIs. - Do not store bearer tokens or session identifiers
> in localStorage. - Do not trust user IDs or role claims supplied by
> the browser. - Avoid account-enumeration leaks in login errors. - Do
> not log passwords, cookies or session tokens. - Use CSRF protection
> where required by the selected cookie/session design.
>
> **Database requirements** Inspect existing schema and migration
> conventions first. If tables are needed, create a reviewed additive
> migration only. Do not run it against an existing database without
> confirming the target, backup and approval. Do not reset, seed over,
> drop or recreate any database or volume.
>
> **Tests** Add tests for valid login, invalid credentials, logout,
> expired/revoked session, protected route access and password handling.
> Run existing tests, lint, TypeScript and build.
>
> **Out of scope:** company-level authorization, full role/permission
> administration, business modules, external SSO and MFA implementation
> unless already present and trivial to preserve.
>
> Do not commit or push. Report security design, endpoints, files
> changed, migration details, tests and any unresolved risks.

### Completion gate

A user can securely sign in and out; unauthenticated users cannot access
protected pages or APIs; session lifecycle and password handling are
tested; no credentials are hard-coded.

------------------------------------------------------------------------

## Milestone 3 --- Roles, permissions and multi-company access control

**Goal:** Make access control authoritative on the backend and scope
each user to permitted companies.

### Initial role model

-   **Group Owner / CEO:** group-wide access and consolidated reporting.
-   **Group Administrator:** user, company and system administration
    within granted scope.
-   **Business Analyst:** read and analyze permitted company/group data;
    no unauthorized write or approval rights.
-   **Company Manager:** management access limited to assigned company
    or companies.
-   **Accountant / Finance Officer:** finance operations and reporting
    within assigned company scope.
-   **Department Manager:** permitted departmental information and
    workflows within assigned company.

Roles should be permission bundles, not hard-coded assumptions scattered
through the code. Support user-to-company assignments and leave room for
custom roles later.

### Antigravity prompt

> Implement **Milestone 3: RBAC and Multi-Company Access Control**.
>
> Inspect the current authentication implementation, schema, API guards,
> frontend route structure and existing changes before editing.
>
> **Required capabilities** 1. Define permissions as explicit
> action/resource pairs, such as `companies.read`, `companies.manage`,
> `finance.read`, `finance.create`, `finance.approve`, `reports.export`,
> `users.manage`. 2. Implement role-to-permission assignments. 3.
> Implement user-to-company assignments, including group-wide scope for
> authorized group roles. 4. Enforce permissions and company scope in
> backend guards/services on every protected endpoint. 5. Ensure company
> IDs supplied by a client are checked against the authenticated user's
> assignments. 6. Add safe administrative workflows to create users,
> assign roles and grant/revoke company access. 7. Add frontend
> navigation and action visibility based on permissions for usability
> only; backend remains authoritative. 8. Add a clear access-denied
> experience. 9. Audit sensitive changes to roles and company
> assignments.
>
> **Important authorization tests** - CEO can access all eight
> authorized companies. - A Company Manager assigned to Company 02
> cannot read Company 03 data, even by changing the URL or API
> payload. - An analyst cannot perform write/approval actions without
> the relevant permission. - An unassigned user cannot access a
> company's records. - Revoked permissions take effect appropriately,
> including for existing sessions. - List, detail, export and aggregate
> endpoints all enforce scope.
>
> Do not rely on frontend hiding as security. Avoid creating a superuser
> bypass that is reachable by ordinary users.
>
> Use additive migrations only after review, target confirmation and
> backup approval. Preserve all existing data and user changes. Run the
> full test suite, lint, TypeScript and build. Do not commit or push.
>
> Report the permission matrix, data model, enforcement points, test
> evidence and any remaining authorization gaps.

### Completion gate

Automated tests prove company isolation across API reads, writes,
exports and aggregates. A user cannot access another company by changing
a request parameter or URL.

------------------------------------------------------------------------

## Milestone 4 --- Company portfolio and organizational structure

**Goal:** Allow authorized users to manage the group structure and eight
company records.

### Antigravity prompt

> Implement **Milestone 4: Company Portfolio and Organizational
> Management**.
>
> Start by inspecting current organization/company tables, seed/demo
> data, authorization rules and dashboard components. Do not duplicate
> existing entities or bypass RBAC.
>
> **Features** 1. Company portfolio list with search, filtering and
> status. 2. Company profile/detail page. 3. Create, edit,
> archive/deactivate and reactivate company records according to
> permissions. 4. Configurable company profile fields: display name,
> legal name (optional), registration reference (optional), operating
> status, contact details, address, base currency, financial year
> settings and notes. 5. Departments and organizational units within a
> company. 6. Company-specific settings with safe defaults. 7.
> Company-level manager assignments using the existing access-control
> model. 8. Group overview showing all eight placeholder companies when
> no real company details have been provided. 9. Change history/audit
> trail for sensitive profile and structure changes.
>
> **Data integrity** - Do not invent real company identities or
> details. - Keep Company 01--08 as placeholders until the owner
> provides actual information. - Avoid deleting companies that have
> linked records; use archive/deactivation and preserve history. -
> Validate unique identifiers and prevent accidental duplicate company
> records. - Enforce company scope on every endpoint.
>
> **UX:** Provide clear empty states, validation errors, confirmation
> for sensitive changes and responsive pages.
>
> Use additive migrations only if necessary and follow the
> backup/approval procedure. Add tests for CRUD permissions, duplicate
> prevention, archive behavior and company isolation. Run all quality
> checks. No commit or push.

### Completion gate

Authorized administrators can maintain company profiles and departments;
access boundaries and audit history work; no company is silently
deleted.

------------------------------------------------------------------------

## Milestone 5 --- Financial intelligence foundation

**Goal:** Build management-level financial records and reporting without
claiming to replace statutory accounting software.

### Scope

-   Financial categories/accounts for management reporting.
-   Income and expense records.
-   Receivables and payables tracking.
-   Budgets and budget lines.
-   Financial periods.
-   Cash position and cash-flow summaries.
-   Company and consolidated views.
-   Data source and verification status on imported/manual records.
-   Reconciliation and audit history.

### Antigravity prompt

> Implement **Milestone 5: Financial Intelligence Foundation** as a
> management reporting layer, not a replacement for a full accounting
> ledger or statutory accounting system.
>
> First inspect the existing schema, company scoping, permissions,
> decimal conventions, migration system and audit implementation.
> Produce a short design proposal before coding if the current
> architecture does not already establish financial record conventions.
>
> **Financial capabilities** 1. Income/revenue records with date,
> company, category, amount, currency, reference, description, source
> and verification status. 2. Expense records with equivalent traceable
> fields. 3. Receivables and payables tracking with due dates and
> status. 4. Budget creation by company, period and category. 5.
> Budget-versus-actual reporting. 6. Cash movement summaries based only
> on records whose meaning and status are clearly defined. 7. Company
> financial overview and authorized group consolidated overview. 8.
> Period filters and drill-down from summary figures to source records.
> 9. Clearly distinguish entered, imported, verified, unverified,
> estimated and synthetic data.
>
> **Financial correctness** - Store monetary values using PostgreSQL
> numeric/decimal types and exact decimal handling. - Never use
> JavaScript floating-point arithmetic for authoritative totals,
> percentages or balances. - Store currency per record and do not add
> unlike currencies without a documented exchange-rate conversion. -
> Record source, creator, timestamps and verification status. - Do not
> silently edit or delete approved records. Use correction/reversal
> events with audit history. - Do not imply that management summaries
> are audited accounts or statutory financial statements. - Do not infer
> cash balances from revenue less expenses unless the model explicitly
> supports that interpretation.
>
> **Permissions:** Finance read, create, edit, verify, approve and
> export actions must be separate permissions and company-scoped.
>
> **Tests:** decimal accuracy, currency handling, period filters,
> company isolation, budget variance, record status, correction/reversal
> audit history and consolidated totals.
>
> Use reviewed additive migrations only after target confirmation and
> backup approval. Do not import real financial data or invent actual
> figures. Demonstration data must be synthetic and visibly labeled.
>
> Run tests, lint, TypeScript and build. No commit or push. Report
> calculations and their definitions clearly.

### Completion gate

All financial summaries reconcile to their underlying records; currency
mixing is prevented; decimals are exact; permissions and audit history
are tested.

------------------------------------------------------------------------

## Milestone 6 --- Revenue, sales and customer intelligence

**Goal:** Add a management view of revenue generation and customer
relationships. This is not intended to replace an existing POS or CRM.

### Antigravity prompt

> Implement **Milestone 6: Revenue, Sales and Customer Intelligence**.
>
> Inspect current data models and financial records first. Reuse
> existing entities and avoid creating duplicate customer or revenue
> concepts.
>
> **Features** 1. Customer directory scoped to company or explicitly
> shared group customers. 2. Customer profiles, contact details, status
> and notes with appropriate privacy controls. 3. Leads and
> opportunities with source, owner, stage, expected value, probability
> and expected close date. 4. Sales targets by company, team, period and
> authorized owner. 5. Sales/revenue performance views: actual versus
> target, trends, period comparisons and customer concentration. 6.
> Quotations or sales pipeline tracking only if the model can
> distinguish pipeline values from realized revenue. 7. Customer
> activity history and follow-up tasks. 8. Drill-through from charts to
> source records. 9. Clearly distinguish pipeline, invoiced sales,
> collected cash and recognized revenue. Do not treat them as
> interchangeable.
>
> **Integration principle:** GCIC is initially an intelligence layer. Do
> not build a full POS, payment gateway or accounting replacement.
> External system records must retain source references and import
> status.
>
> **Controls:** company scope, permissions, audit events, duplicate
> checks and validation of amounts/dates. Protect personal contact
> information and restrict exports.
>
> Add tests for sales-stage calculations, target variance, customer
> isolation, duplicate handling and the distinction between pipeline and
> realized revenue. Use synthetic demo records only. Follow migration
> and backup rules. Run all quality checks; no commit or push.

### Completion gate

Pipeline, sales, invoiced revenue and cash collection are separately
represented; company-level access and drill-down are correct.

------------------------------------------------------------------------

## Milestone 7 --- Workforce and operations management

**Goal:** Provide high-level workforce and operational visibility
without collecting unnecessary sensitive personal information.

### Antigravity prompt

> Implement **Milestone 7: Workforce and Operations Management**.
>
> Inspect current roles, company/department structure, access control,
> audit trail and existing models before coding.
>
> **Workforce capabilities** - Employee directory with minimal necessary
> fields. - Company and department assignment. - Job title, employment
> status and manager relationship. - Role/assignment history. -
> Performance objectives and review summaries where authorized. -
> Workforce summary metrics such as headcount and department
> distribution.
>
> **Operations capabilities** - Operational reports and configurable
> metrics. - Tasks, projects, owners, deadlines, status and priority. -
> Department-level and company-level operational dashboards. -
> Milestones, blockers and issue tracking. - Operational targets and
> progress summaries.
>
> **Privacy and security** - Collect only data necessary for the stated
> business purpose. - Do not add national ID, bank, medical, biometric,
> disciplinary or other highly sensitive fields without a documented
> need and explicit approval. - Restrict employee-level details to
> authorized roles. - Keep group-wide workforce analytics aggregated
> where possible. - Audit access and changes to sensitive employee
> records.
>
> **Tests:** company and department isolation, employee permission
> boundaries, task/project access, status transitions, audit history and
> aggregated reporting.
>
> Do not build payroll. Do not invent real employees or performance
> outcomes. Use synthetic demonstration data with clear labels. Apply
> safe additive migrations only after review/backup approval. Run all
> checks; no commit or push.

### Completion gate

Managers see only permitted workforce and operational data; aggregate
metrics are accurate; sensitive fields are minimized and protected.

------------------------------------------------------------------------

## Milestone 8 --- Strategy, objectives and risk management

**Goal:** Help group leadership track strategic priorities, execution
and risk across companies.

### Antigravity prompt

> Implement **Milestone 8: Strategic Planning and Risk Management**.
>
> Inspect current company structure, permissions, audit model,
> task/project models and reporting conventions. Reuse existing entities
> where possible.
>
> **Strategic planning** 1. Group and company objectives. 2. Measurable
> key results with owners, baselines, targets, due dates and progress.
> 3. Strategic initiatives linked to objectives. 4. Milestones, status,
> dependencies and blockers. 5. Decision register recording decision,
> owner, date, rationale, affected companies and follow-up actions. 6.
> Executive review views showing on-track, at-risk, delayed and
> completed objectives.
>
> **Risk management** 1. Risk register with description, category,
> affected company, likelihood, impact, owner and status. 2. Mitigation
> actions, due dates and responsible persons. 3. Risk scoring with a
> documented, configurable method. 4. Risk history and review dates. 5.
> Group and company risk dashboards, filtered by access rights.
>
> **Rules** - Clearly distinguish user-entered facts, calculated scores
> and recommendations. - Do not claim that a risk score is an objective
> certainty. - Audit important changes to objectives, decisions and
> risks. - Enforce company scope and role permissions. - Do not allow AI
> or automated processes to close risks or approve strategic decisions.
>
> Add tests for scoring rules, progress calculations, permission
> boundaries, status transitions and audit history. Use synthetic
> examples only. Follow migration safeguards and run all quality checks.
> No commit or push.

### Completion gate

Objectives and risks have owners, measurable status and history;
consolidated views respect access control.

------------------------------------------------------------------------

## Milestone 9 --- Data import and integration management

**Goal:** Create a controlled pathway to bring data from existing
company systems into GCIC.

### Antigravity prompt

> Implement **Milestone 9: Data Import and Integration Management**.
>
> GCIC must coexist with companies' existing accounting systems, POS
> platforms, inventory tools, websites and other applications. Do not
> replace them.
>
> **First deliver a design and threat review** for import handling, file
> storage, validation, duplicate prevention, access control and
> auditability. Then implement the safest useful first increment.
>
> **Initial import capabilities** 1. CSV and XLSX upload for authorized
> users. 2. Import templates and documented column definitions. 3. File
> size/type limits and safe parsing. 4. Preview before import. 5. Column
> mapping to GCIC fields. 6. Validation with row-level error messages.
> 7. Duplicate detection and explicit duplicate resolution policy. 8.
> Dry-run mode. 9. User confirmation before applying valid rows. 10.
> Import batch history, source file reference, uploader, timestamps and
> results. 11. Reconciliation summaries comparing source totals/row
> counts with accepted records. 12. Safe retry behavior and idempotency.
>
> **Future integration framework** Design extensible connector records
> for APIs, webhooks and scheduled synchronization. Do not implement
> many live vendor integrations in this milestone. Keep credentials
> encrypted and outside logs/source control.
>
> **Security** - Treat uploaded files as untrusted. - Prevent formula
> injection in exported spreadsheets. - Prevent CSV/XLSX parser abuse
> and oversized-file denial of service. - Never execute macros or
> embedded content. - Enforce company permissions and file access
> control. - Preserve original source references and import audit
> trails. - Never silently overwrite verified records.
>
> **Data quality:** distinguish imported, validated, verified, rejected
> and reconciled records. Provide a clear error report and allow safe
> correction/re-import.
>
> Tests must cover malformed files, invalid rows, duplicate files/rows,
> unauthorized imports, cross-company attempts, dry-run behavior,
> idempotency and reconciliation.
>
> Do not connect to real company systems or use real credentials yet.
> Use synthetic test files. Follow migration/backup safeguards. Run all
> checks; no commit or push.

### Completion gate

An authorized user can safely preview, validate, dry-run, confirm and
reconcile a synthetic import. Repeated uploads cannot silently duplicate
records.

------------------------------------------------------------------------

## Milestone 10 --- Reports, analytics and executive command centre

**Goal:** Turn verified, permission-scoped information into useful
executive reporting.

### Antigravity prompt

> Implement **Milestone 10: Reports, Analytics and Executive Command
> Centre**.
>
> Inspect the existing dashboard, all completed data modules, metric
> definitions, access control and financial calculation services. Do not
> create a second source of truth for any metric.
>
> **Executive dashboard** - Group portfolio overview. - Company
> comparison with clear period and currency context. - Revenue and
> expense trends. - Budget-versus-actual. - Receivables/payables
> overview. - Sales targets and pipeline, separately labeled. -
> Operational and strategic objective progress. - Risk summary. - Recent
> important events and alerts. - Data freshness and import/integration
> health.
>
> **Analytics requirements** 1. Every KPI must have a written
> definition, source and calculation method. 2. Show date range,
> financial period, currency and company scope. 3. Support drill-down to
> authorized source records. 4. Clearly label synthetic, estimated,
> unverified and verified data. 5. Never aggregate different currencies
> without an explicit conversion method and rate provenance. 6. Avoid
> misleading comparisons when data is missing or periods differ. 7. Show
> "insufficient data" rather than inventing values. 8. Apply backend
> authorization to every dashboard and export query.
>
> **Exports** Provide permission-controlled PDF, XLSX and CSV reports
> where appropriate. Protect against spreadsheet formula injection and
> avoid exposing fields the user cannot view in the application.
>
> **Performance** Use indexed, bounded queries and pagination. Add
> caching only where invalidation and authorization behavior are safe.
> Do not precompute or cache cross-company data in a way that leaks it
> to unauthorized users.
>
> Add tests for metric definitions, aggregation, date boundaries,
> currency handling, data freshness, company scope and export
> permissions. Run all quality checks. No commit or push.

### Completion gate

Dashboard KPIs reconcile with source records, have definitions, respect
user scope and disclose data quality/freshness. Exports match visible
authorized data.

------------------------------------------------------------------------

## Milestone 11 --- Notifications and workflow automation

**Goal:** Notify users about meaningful events and support controlled
workflow reminders.

### Antigravity prompt

> Implement **Milestone 11: Notifications and Workflow Automation**.
>
> Inspect the event model, task/approval workflows, permissions and
> existing notification UI first.
>
> **Initial capabilities** 1. In-app notifications. 2. User notification
> preferences. 3. Read/unread state and notification history. 4. Alerts
> for overdue tasks, upcoming deadlines, budget thresholds, unresolved
> risks, import failures and data synchronization problems. 5. Role- and
> company-scoped recipients. 6. Configurable thresholds and notification
> frequency. 7. Background job architecture only if justified by the
> current deployment model; otherwise begin with a simple reliable
> mechanism. 8. Idempotency to avoid repeated duplicate alerts. 9. Audit
> trail for important workflow events.
>
> **Controls** - Notifications must not disclose information outside the
> recipient's permissions. - Do not send email/SMS/WhatsApp without an
> explicitly configured provider and approval. - Do not let automation
> approve financial transactions, change permissions, close risks or
> perform irreversible actions. - Make automated actions visible and
> explainable.
>
> Add tests for recipient scope, duplicate suppression, preferences,
> notification status and event handling. Do not add unnecessary
> infrastructure. Run all quality checks. No commit or push.

### Completion gate

Notifications are useful, non-duplicative, permission-scoped and do not
perform unauthorized business actions.

------------------------------------------------------------------------

## Milestone 12 --- AI business advisor (only after data foundation is reliable)

**Goal:** Add optional AI-assisted explanation and analysis while
keeping business decisions under human control.

### Antigravity prompt

> Implement **Milestone 12: AI Business Advisor --- Read-Only,
> Evidence-Grounded First Release**.
>
> Do not begin until the core data modules, permissions, metric
> definitions, data-quality indicators and audit model are working.
>
> **First release capabilities** 1. Answer questions using only data the
> signed-in user is authorized to access. 2. Explain dashboard metrics
> with their definitions and source periods. 3. Summarize changes,
> trends, anomalies and missing data. 4. Compare companies only when the
> user has permission and the currencies/periods are comparable. 5.
> Offer recommendations with explicit supporting evidence, assumptions
> and uncertainty. 6. Distinguish facts, calculations, estimates and
> suggestions. 7. Link each important claim to the underlying report or
> source record where permitted. 8. Record AI request metadata and
> outcomes without storing unnecessary sensitive prompts or secrets. 9.
> Provide a clear AI-disabled fallback so the rest of GCIC works without
> an AI provider.
>
> **Safety and correctness** - AI must not invent missing financial
> data. - AI must not bypass backend permissions or receive unauthorized
> company data in its context. - AI must not approve payments,
> transactions, users, permissions or strategic decisions. - AI must not
> modify source records. - Require human review before any suggested
> action is applied. - Do not expose confidential company data to an
> external model provider without explicit owner approval and a reviewed
> data-processing arrangement. - Provide configurable retention and
> provider settings.
>
> Start with read-only analysis. Do not implement autonomous agents or
> write-capable tools in this milestone.
>
> Test authorization isolation, unsupported questions, missing data,
> conflicting data, prompt injection from imported content, provider
> failure and AI-disabled operation. Run all quality checks. No commit
> or push.

### Completion gate

AI answers are permission-scoped, evidence-grounded, clearly qualified
and read-only. The platform remains fully usable when AI is disabled.

------------------------------------------------------------------------

## Milestone 13 --- Production readiness, security and deployment

**Goal:** Prepare for real company data only after security, backup,
recovery and operational controls are verified.

### Antigravity prompt

> Conduct **Milestone 13: Production Readiness and Security Review**. Do
> not deploy or migrate production data during this task.
>
> **Inspect and report first** - Dependency vulnerabilities and whether
> affected code paths are reachable. - Authentication, session,
> authorization and company isolation. - Input validation and output
> encoding. - CSRF, XSS, SSRF, SQL injection and file-upload risks. -
> Secrets handling and environment separation. - API rate limiting and
> abuse controls. - Audit logging and sensitive-data exposure. -
> Database privileges, backups and restore procedures. - File storage
> security. - Error handling and log redaction. - Health checks,
> monitoring and alerting. - Docker image/build security and deployment
> configuration. - TLS, security headers and cookie configuration. -
> Data retention and deletion procedures. - Export security and
> spreadsheet formula injection.
>
> **Required operational capabilities** 1. Separate development, staging
> and production environments. 2. Documented secrets provisioning; no
> production secrets in Git. 3. Automated, encrypted backups with
> retention policy. 4. A tested restore rehearsal in an isolated
> database/environment. 5. Documented migration and rollback/recovery
> procedure. 6. Health/readiness checks and structured, redacted logs.
> 7. Monitoring and alerting for API, database and background jobs. 8.
> Deployment runbook and incident response checklist. 9. Access review
> and emergency account recovery procedure. 10. Load/performance test
> appropriate to expected usage.
>
> **Security decision:** Produce a prioritized findings report with
> severity, evidence, reachability, remediation and residual risk. Do
> not claim production-ready while critical/high exploitable findings
> remain unresolved.
>
> Do not expose real company data in a public demo. Do not deploy,
> rotate production credentials, run production migrations or change DNS
> without explicit approval.
>
> Preserve all existing work and data. No destructive commands. No
> commit or push unless explicitly requested. Report what is ready, what
> is not, and the exact prerequisites before real data can be onboarded.

### Completion gate

A documented security review, tested backup/restore, production
configuration and operational runbook exist. The owner explicitly
approves production deployment and real-data onboarding.

------------------------------------------------------------------------

# Separate security maintenance track

This track is deliberately separate from feature development. Do not mix
broad dependency upgrades into a business-feature milestone.

## Security task A --- Review and resolve the Next/PostCSS issue

> Review the current Next.js and PostCSS dependency tree and the
> previously identified PostCSS advisories. Check official release notes
> and package metadata for a supported patched Next.js release. Confirm
> the exact installed transitive dependency and whether the advisory
> remains applicable.
>
> Do not assume an npm override works. Do not hand-edit the lockfile. Do
> not use `--force`. Do not jump to Next 16 without a dedicated
> migration branch and test plan.
>
> If a supported patch is available, propose the smallest reproducible
> upgrade and test it in isolation. Preserve the current worktree and
> all user changes. Do not touch the database. Do not commit or push.
>
> Report installed versions, patched versions, advisories, exposure
> assessment, reproducibility and test results. If no safe patch is
> available, document the residual risk and stop.

## Security task B --- Backend and data-layer dependency upgrades

> Perform a separate dependency audit for NestJS, Drizzle ORM, Zod and
> other backend/runtime packages.
>
> First inventory direct and transitive dependencies, Node/TypeScript
> requirements, advisories, affected code paths and breaking changes.
> Distinguish production dependencies from development/test tools.
>
> Propose staged upgrades, one compatible family at a time. Do not
> upgrade everything together. Do not apply `npm audit fix --force`. Do
> not alter database schema or run migrations as part of dependency-only
> work.
>
> For ORM upgrades, test generated SQL and migrations only against a
> disposable isolated database. Never use the real development database
> for an experiment.
>
> Preserve dirty changes. No commit or push. Report the plan and wait
> for approval before implementing.

## Security task C --- Next.js 16 migration (only if still justified)

> Create a separate migration branch from the accepted frontend
> baseline. Inspect the official Next.js 16 migration guide and exact
> target release requirements.
>
> Upgrade only the frontend framework and directly required compatible
> tooling. Keep React 19.2.9 unless compatibility evidence requires
> otherwise.
>
> Explicitly check: - `next lint` removal and migration to ESLint CLI. -
> `eslint-config-next` compatibility. - Turbopack dev and production
> build behavior. - Tailwind CSS 4/PostCSS integration. - Jest and
> `next/jest`. - async request APIs and route handlers. -
> middleware/proxy conventions. - image optimization behavior. -
> dashboard rendering and frontend-to-API communication.
>
> Run tests, lint, TypeScript, clean install, production build and
> browser smoke tests. Do not touch the backend or database. Preserve
> dirty work; no force upgrade, commit or push without approval.

------------------------------------------------------------------------

# Recommended working routine

For every milestone:

1.  Start from the current accepted branch and inspect `git status`.
2.  Give Antigravity only the current milestone prompt.
3.  Let it inspect before it edits.
4.  Review its change summary and exact file list.
5.  Run the stated tests and inspect failures rather than accepting a
    green summary without evidence.
6.  Review any database migration separately before applying it.
7.  Confirm the milestone's completion gate.
8.  Only then move to the next milestone.
9.  Commit a completed milestone only when the user explicitly asks or
    approves the commit.
10. Keep this roadmap updated with the accepted milestone, branch,
    commit, unresolved risks and next task.

## Milestone tracking

  Milestone   Description                                       Status
  ----------- ------------------------------------------------- ----------------
  1           Frontend foundation, styling and navigation       Completed
  2           Authentication and session foundation             Migration applied - administrator provisioning pending
  2           Authentication and sessions                       Not started
  3           RBAC and multi-company access control             Not started
  4           Company portfolio and organization                Not started
  5           Financial intelligence                            Not started
  6           Revenue, sales and customer intelligence          Not started
  7           Workforce and operations                          Not started
  8           Strategy and risk management                      Not started
  9           Data imports and integrations                     Not started
  10          Reports, analytics and executive command centre   Not started
  11          Notifications and workflow automation             Not started
  12          AI business advisor                               Not started
  13          Production readiness and deployment               Not started

**Current next action:** Configure GCIC_ADMIN_EMAIL and
GCIC_ADMIN_PASSWORD in the local, untracked API environment, provision
the initial administrator, and verify sign-in against the existing
database. Review and confirm the Milestone 2 completion gate before
starting Milestone 3.
