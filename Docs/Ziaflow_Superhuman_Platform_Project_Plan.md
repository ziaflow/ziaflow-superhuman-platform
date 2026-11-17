ZiaFlow Superhuman Platform
Standalone AI agent development, integration, and workflow engineering project
Project status: Local foundation prepared; read-only pilot not yet performed
Document version: 1.0
Date: November 17, 2026
Working directory: C:\Users\jerem\ziaflow superhuman platform
GitHub repository: https://github.com/ziaflow/ziaflow-superhuman-platform (GitHub authentication, repository access, and private visibility verified; branch protection and rulesets unverified)
Development environment: Windows + VS Code + Codex
Primary user-facing platform: Superhuman Go, Superhuman Docs, and Superhuman Mail
Boundary: Completely independent of Hermes
1. Executive summary
ZiaFlow will build a standalone, code-first engineering platform for Superhuman Go agents and cross-system business workflows. The project combines VS Code, Codex, the Superhuman Packs SDK, MCP, APIs, GitHub, and the existing Superhuman ecosystem. It will standardize development, testing, documentation, deployment, and operation of AI-assisted business processes while reusing the Go agents and business applications already available.

The long-term vision is an agent-assisted agency operating system supporting a complete client lifecycle: prospect discovery, lead qualification, proposal creation, approval, onboarding, project delivery, content production, monitoring, reporting, change requests, renewals, and sales growth. The first milestone is deliberately smaller: a verified standalone development environment, a documented inventory of existing Superhuman Go agents, and one safely tested read-only pilot reusing existing Docs and the Docs Readiness Check agent where live verification permits.

Core decision: Use the existing workspace and its configured GitHub repository, ziaflow/ziaflow-superhuman-platform; authentication, access, and private visibility were verified. Do not reuse ziaflow-agents, connect to Hermes' runtime or configuration, or place this work in the production website repository.
What success looks like
- An independent GitHub repository and reproducible VS Code environment.
- A documented, tested method to build and install code-defined agents in Superhuman Go using the SDK where the installed version supports it.
- Separate, permission-scoped MCP/API integrations for the required systems.
- A clear catalog of existing Builder-created Go agents, with ownership, triggers, tools, permissions, and overlapping responsibilities recorded.
- Versioned agent specifications, tests, evaluation cases, approval rules, logs, and release records.
- One complete sales-to-onboarding workflow, then an SEO-to-publishing workflow, with explicit human review gates.
- A pathway to bounded autonomy based on evidence and testing rather than unrestricted agent-to-agent delegation.
2. Why this project exists
ZiaFlow already has numerous Superhuman Go agents and integrations, but they were largely created in the online Agent Builder. The goal is not to rebuild them from scratch. The goal is to make agent development more technical, reliable, testable, reusable, integrated, and less dependent on manual context transfer.

The project addresses these problems:
1. Agent specifications, triggers, tool access, and test evidence are not yet unified in version control.
2. Multiple agents have potentially overlapping responsibilities, which may cause duplicated work or inconsistent decisions.
3. Connected applications may differ in what they expose to ChatGPT, Go, Codex, and VS Code; a connection in one environment does not establish another connection.
4. Multi-step business activities require durable state, retries, permissions, approvals, and audit trails that MCP alone does not provide.
5. ZiaFlow wants to automate across its ecosystem—Sales, Docs, Mail, Close, ClickUp, Sanity, Astro, analytics, and other tools—without prematurely connecting every app or handing production privileges to autonomous agents.
6. Production systems and client information must remain protected during development and experimentation.
The guiding principle is reuse before build; evidence before action; approval before consequential changes.
3. Decisions made in this discussion
Decision	Final position	Reason
Standalone or shared with Hermes?	Standalone	Explicit requirement: no Hermes dependencies, shared profiles, memory, junctions, scheduler, or runtime configuration
New or existing GitHub repository?	Existing private ziaflow/ziaflow-superhuman-platform repository; access verified	Existing ziaflow-agents is Hermes-centric, and the production website repository has a different ownership and risk boundary
Main development surface	VS Code + Codex	Actual local SDK/code/MCP configuration, reviewable changes, unit tests, CI, version history
Human-facing workflow surface	Superhuman Go + Docs + Mail	Existing agents, contextual workflows, documentation, communication, and approvals
Existing Builder agents	Retain and inventory first	Their configurations are not established as directly importable/editable from VS Code
New code-defined agents	Superhuman Packs SDK where supported	Code-based specifications, reusable tools and tests; verify installed SDK commands against official reference
External connections	MCP and scoped APIs/connectors	Controlled access; each client/runtime requires its own authentication and testing
Workflow orchestration	Explicit orchestrator/state machine, selected after pilot	MCP exposes tools, but does not itself manage job state, retries, approvals, or completion
Shared operational data	Supabase as an optional coordination/audit layer	Link external IDs and workflow events; do not replace authoritative records
Production autonomy	Gradual, gated rollout	Test failures, security exposure, duplicate outreach, and unwanted publishing must be prevented


Non-goals
- Rebuild Hermes or operate this system using Hermes agents.
- Embed the full Superhuman Go Agent Builder inside VS Code; that is not established as supported.
- Automatically convert the existing online Builder catalog to SDK source files without a verified migration mechanism.
- Replace Close, ClickUp, Sanity, Superhuman Mail, accounting tools, or other systems of record with Supabase.
- Connect every MCP server or install every framework during initial setup.
- Run unattended outreach, client communication, production deployments, billing changes, or bulk publishing in the first release.
4. Existing ecosystem and repository findings
4.1 GitHub review performed
The connected GitHub account returned 51 repositories owned by ziaflow during this discussion. Key repository roots, manifests, and READMEs were inspected read-only. These findings describe repository files, not a live verification of the user's Windows laptop, credentials, running services, or production deployments.
Repository	Visibility at review	Relevant findings	Decision
ziaflow/ziaflow-agents	Private	AGENTS.md, Hermes profiles and skills, LangGraph, Sentry/LangSmith scripts, guardrails, GitHub workflow	Do not use: dedicated to Hermes and local/cloud runtime boundaries
ziaflow/packs-sdk-fork	Public	SDK source, CLI, examples, tests, runtime and documentation	Reference only; do not make a forked SDK the application base
ziaflow/openai-pack	Public	Coda Pack using @codahq/packs-sdk	Reference only; distinct from the new Go SDK project
ziaflow/seo-agent-export	Public	Mastra, Inngest, MCP, GA4, Clarity-related dependencies	Review for reusable patterns/components; inspect security before any reuse
ziaflow/marketing-team-eve-template	Private	Marketing multi-agent template, TypeScript, approval concepts	Optional reference; do not adopt an additional framework by default
ziaflow/sanity-copilot-eve-template	Private	Sanity workflow template with approval patterns	Optional reference for content workflows
ziaflow/astro-wind-zf-test	Public	Existing Astro website, Sanity integration, tests, agent and MCP-related files	Remain separate; integrate through reviewed interfaces and PRs


Repository conclusion: Although ziaflow-agents contains significant agent infrastructure, its documented identity and local paths are expressly Hermes-oriented. Reusing it would violate the standalone-project requirement. The designated standalone repository provides the intended separation; branch protection and rulesets remain unverified.
4.2 Existing Superhuman Go agents from the supplied discussion
The prior agent catalog includes the following useful groups. Names and described capabilities were supplied in the conversation; individual prompts, live trigger settings, credentials, and actual tool permissions have not been audited.
Group	Candidate agents	Proposed use
Sales	Mail & Docs → Close Importer; ZiaFlow Opportunity Scout; Proposal Builder	Lead enrichment, deduplication, opportunity/proposal drafts
Delivery	Docs Ops Orchestrator; Docs Project Manager; Handoff Guard	Project setup, assignments, handoffs, operations
Content	ZiaFlow SEO & Editorial Workflow; Research Writer; SEO Blog Quality Editor	Source-backed content research, drafting, review
Engineering	Web Development Agent; GitHub Repository Reviewer	Code inspection, website QA and reviewed changes
Oversight	Docs Readiness Check; Approval Brief; Decision Ready; Intent Guardrail	Evidence checks, missing context, approvals


Potential overlaps to inspect, not confirmed duplicates: Daily Updates vs Daily Brief; two Calendar Triage listings; Proposal Builder variants; several decision-support and Docs auditing agents. Do not delete or merge agents on the basis of names alone.
5. Intended system architecture
```mermaid
flowchart TD
  HUMAN[User / ZiaFlow operator] --> GO[Superhuman Go Agents & Agent Builder]
  HUMAN --> IDE[VS Code + Codex]
  GO <--> DOCS[Superhuman Docs / Mail]
  IDE --> REPO[Private GitHub Repo + CI]
  IDE --> SDK[Superhuman Packs SDK]
  SDK --> GO
  GO --> ORCH[Workflow Orchestrator / State Machine]
  ORCH --> TOOLS[Scoped MCP / API Connectors]
  TOOLS --> CRM[Close]
  TOOLS --> PROJECT[ClickUp]
  TOOLS --> CMS[Sanity / Astro]
  TOOLS --> DATA[Analytics / Supabase]
  ORCH --> AUDIT[Approvals, Events & Evidence]
```
This is a target architecture, not a claim of working deployed connections. The exact ability of SDK-defined agents to run a particular workflow, schedule, or connector must be validated.
Component responsibilities
- VS Code + Codex: local code editing, agent development, refactoring, inspection, tests, code review, developer documentation. Codex is not a required production runtime.
- Superhuman Go: user-facing agents, supported contextual triggers, interaction, and agent installation/configuration. Existing Builder agents stay in the Builder unless a supported programmatic path is verified.
- Superhuman Docs: approved SOPs, current project knowledge, decisions, templates, and human-readable agent runbooks. Keep technical source files and release history in GitHub.
- Superhuman Mail: communication context, draft preparation, and review-controlled email actions.
- Packs SDK: code-backed Go agents and/or custom connectors as supported by the version and workspace plan. Validate capabilities with official quickstart and CLI, not old snippets alone.
- MCP: interoperable tool and data access. It does not inherently provide business orchestration, retries, scheduling, or automatic sharing of Go/ChatGPT/Codex configuration.
- Workflow orchestrator: job state, routing, deadlines, bounded retries, approvals, deduplication, and verification. Start minimally; evaluate whether a new framework is necessary.
- Supabase (optional): workflow IDs, external record links, events, approvals, metrics and evidence references, not a wholesale copy of every business application's data.
- GitHub Actions: validation and scanning on PRs; production credentials/actions remain protected by review gates.
Source-of-truth rules
Information	Authoritative system	Cross-system use
Contacts, organizations, opportunities, deal stage	Close	Read by assistants; update through approved CRM workflows
Tasks, project execution and milestones	ClickUp	Reviewable project events, assignments and status
Website editorial content and drafts	Sanity	Preview and publication through controlled CMS workflow
Astro application source and deployment history	Website GitHub repo / Vercel	PR and build checks, not unmanaged writes
Approved SOPs and operational knowledge	Superhuman Docs	Linked to agent specs in GitHub
Agent code, tests, release configuration	Designated GitHub repository	SDK build and CI
Workflow event history and external IDs	Orchestrator/Supabase if adopted	Read-only dashboards and audit trails
Client email conversations	Superhuman Mail / underlying mailbox	Extracted context with message references and approvals


6. Independence requirements: Superhuman project vs Hermes
This boundary is mandatory, not merely a naming convention.
1. Use the existing independent working directory C:\Users\jerem\ziaflow superhuman platform.
2. Use the designated private Git repository and maintain its own AGENTS.md, lockfile, CI, secrets, integration inventory, and releases.
3. Do not use symlinks, NTFS junctions, submodules, copied runtime databases, shared profile directories, or scheduler configuration from Hermes.
4. Do not source secrets or credentials from AppData\Local\hermes, .hermes, ziaflow-agents, or other Hermes storage.
5. Do not configure Hermes as the orchestrator, fallback agent, deployment gateway, or a required tool.
6. Separate monitoring/projects, external service credentials and workflow state where feasible.
7. Reuse general design patterns from other projects only after review; do not import their runtime wiring.
8. The platform must be developable and operable without Hermes running locally or in the cloud.
Authorized APIs may access the same business systems as other independent products, but permissions and service identity must be scoped to this project.
7. Development environment: Windows + VS Code + Codex
7.1 Read-only discovery first
Before installing packages, creating directories, or updating configuration, inspect the existing environment and confirm what's installed:
code --version
node --version
npm --version
git --version
gh --version
codex --version
codex mcp list
code --list-extensions
Inspect local Codex settings for deprecated or ignored keys, but do not change them as part of the discovery stage. Inspect the existing workspace, Git status, and configured remote before making changes. Confirm SDK-specific requirements against current official documentation.
7.2 Required tools
Tool	Purpose	Guidance
VS Code Stable	Primary IDE	Create a dedicated ZiaFlow Superhuman profile
Git and GitHub CLI	Commits, branches and PRs	Confirm authentication; use private repository
Node.js LTS + npm	TypeScript, SDK and tooling	Record version, pin dependencies
TypeScript	SDK agents and connectors	Enable strict type checking
Codex extension + CLI	Engineering assistance	Review-first workflow and scoped tool access
Superhuman Packs SDK	Agent/connector development	Install locally in a contained project package
ESLint + Prettier	Consistent code quality	Enforce in CI
Vitest or equivalent	Unit/integration tests	Start with read-only mocks
GitHub Actions	PR checks	Add minimal CI and secret scanning


Optional only when needed: Python/uv, Playwright, Docker/WSL2, Supabase CLI, Sanity CLI, Vercel CLI, database tooling. Avoid installing all of them immediately.
7.3 VS Code extension baseline
Suggested extensions (verify publisher and extension ID before installing):
Extension	ID	Use
OpenAI Codex	openai.chatgpt	Codex development workflow
ESLint	dbaeumer.vscode-eslint	Linting
Prettier	esbenp.prettier-vscode	Formatting
GitLens	eamodio.gitlens	Git history
GitHub Pull Requests	GitHub.vscode-pull-request-github	PR review
Error Lens	usernamehw.errorlens	Inline diagnostics
EditorConfig	EditorConfig.EditorConfig	Cross-editor conventions


Add Astro, Tailwind, Playwright, Python, YAML, REST Client, Docker, and SQL extensions based on the specific pilot requirements—not by default.
7.4 Optional future SDK setup (not needed for the first pilot; approval required before execution)
Confirm installed SDK and current CLI guidance first; commands can change:
# Proposed, not executed
cd "C:\Users\jerem\ziaflow superhuman platform"
# Existing Git repository: inspect status and remote before proceeding.
npm init -y
npm install --save @superhuman/plugins-sdk
npm install --save-dev typescript @types/node
npx packs init --agent --name "ZiaFlow Agent Lab"
code .
Registration, upload, release, and agent installation involve service-side changes and should be performed only after local validation and separate approval. Never commit .env, generated credentials, authentication tokens, or private customer data.
7.5 GitHub development workflow
- main: keep reviewed and stable; branch protection and rulesets are unverified (inspection returned HTTP 403). No direct production-impacting pushes.
- feature/*: scoped implementation work.
- Pull request template: purpose, source evidence, affected apps, data permissions, test results, rollback steps.
- CI: type check, lint, unit tests, secret scan; later integration/evaluation suites.
- Tags/releases: SDK agent version, connector version, compatible workspace configuration, known limitations.
- Agent specifications: source-controlled and linked to their Go Builder entry; do not imply automatic syncing where unsupported.
8. MCP, connector, and SDK rollout
Phase A: Required first
1. Superhuman Docs MCP — start with an authenticated read-only test on an approved ZiaFlow document.
2. GitHub — repository read, code review, branches and PRs; restrict write permission until needed.
3. Official development documentation — read current Codex and SDK instructions.
For Codex, inspect existing MCP entries before adding anything. Proposed Docs endpoint from the discussion:
codex mcp list
# Only if not already present, after validating current docs:
codex mcp add SuperhumanDocs --url https://docs.superhuman.com/apis/mcp
codex mcp list
Authentication is per client/runtime. ChatGPT app connections are not proof that Codex or Go can access the same service.
Phase B: Sales workflow
- Superhuman Mail: read threads and create drafts; no autonomous sends.
- Close: contacts, opportunities, duplicates, suppressions and history; initially read-only.
- ClickUp: approved project/task creation after an accepted opportunity.
- Superhuman Docs: approved proposal templates, client briefs and SOPs.
Phase C: Content and monitoring
- Sanity: scoped draft access; publishing separately gated.
- Astro website and GitHub: branch/PR and preview testing.
- Vercel: read deployment/preview evidence; protected production actions.
- GSC, GA4, Clarity: read-only performance inputs with verified freshness and attribution.
- Supabase: persisted workflow and audit events if needed.
- Sentry: error logging after integration validation.
Before adding each connection: check whether a native Go connector exists, whether a hosted MCP server or API is supported, what authentication/permissions are required, and whether an existing tested capability already does the job. Don't write a custom connector without a demonstrated gap.
9. Proposed repository structure
Create only what the first pilot needs; the rest represents the target layout.
ziaflow-superhuman-platform/
├── .github/
│   └── workflows/
├── .vscode/
│   ├── extensions.json
│   └── settings.json
├── agents/
│   ├── sales/
│   ├── research/
│   ├── seo/
│   ├── editorial/
│   ├── operations/
│   └── reporting/
├── connectors/
│   ├── superhuman/
│   ├── close/
│   ├── clickup/
│   ├── sanity/
│   └── analytics/
├── workflows/
│   ├── lead-to-onboarding/
│   ├── seo-to-publishing/
│   └── client-reporting/
├── packages/
│   └── shared-types/
├── tests/
│   ├── unit/
│   ├── integration/
│   └── evaluations/
├── docs/
│   ├── architecture/
│   ├── agent-catalog/
│   ├── decisions/
│   └── runbooks/
├── AGENTS.md
├── README.md
├── .gitignore
├── .env.example
├── package.json
└── tsconfig.json
Do not add ziaflow-agents as a dependency or submodule. Website code stays in astro-wind-zf-test, with changes integrated by branches/PRs as needed.
10. Agent specification and testing standard
Every agent should have a versioned specification containing:
Field	Requirement
Name and ID	Stable identifier and user-facing name
Ownership	Owner, author, source Builder/SDK configuration
Purpose	Specific measurable job and boundaries
Trigger	Chat, contextual writing, schedule, event, or manual run
Inputs	Schemas, provenance, freshness requirements
Source of truth	Approved Docs, apps, APIs and record IDs
Tools	Allowlist of connections and actual permissions
Actions	Read / draft / approved write / forbidden
Output	Structured schema, links, references, status
Stop conditions	Missing evidence, access errors, risky request, ambiguity
Costs	Tool-call, token, duration, concurrency and retry limits
Evaluation	Normal, ambiguous, conflicting, missing-data, unauthorized cases
Release	Test evidence, approval, change history and rollback


Agent acceptance criteria
- Can accurately describe what data it accessed and when.
- Separates verified evidence from inference and missing data.
- Does not claim an operation succeeded merely because it produced text.
- Can be tested using repeatable versioned cases.
- Cannot access prohibited tools or perform unapproved consequential writes.
- Produces useful failures and stops on exhausted retries.
- Links findings to source documents/records without exposing secrets.
Initial pilot
Use an approved synthetic Superhuman Doc and the existing Docs Readiness Check Go agent after verifying its live settings, permissions, and execution; otherwise use a documented manual handoff. Cite sources, identify missing information, and record a run ID, timestamps, status, and limitations. External writes, including drafts, require explicit authorization.
11. Workflow 1 — Sales to onboarding (first business pilot)
Goal: Turn a verified lead into a review-ready onboarding package without double entry, duplicate records, unauthorized communication, or invented buying intent.
```mermaid
flowchart LR
  A[Lead / inbound message] --> B[Identify verified contact]
  B --> C[Check Close duplicates & suppression]
  C --> D[Qualify and collect evidence]
  D --> E[Draft follow-up or proposal]
  E --> F{Human approval}
  F -->|Approved| G[Authorized CRM / project update]
  F -->|Rejected| H[Revise or stop]
  G --> I[ClickUp onboarding + Docs brief]
  I --> J[Audit / reconciliation]
```
Business owners: Close for CRM; Superhuman Mail for communication; Superhuman Docs for approved human-readable records; ClickUp for delivery tasks. Workflow coordination can be recorded in Supabase if adopted.

Pilot boundaries: read and draft initially. Do not send outbound messages, merge CRM records, alter suppression status, or start client delivery automatically.

Acceptance gate: demonstrate at least representative happy-path, duplicate-contact, missing-email, suppression, ambiguous inquiry, failed API call, and approval-rejection scenarios. Each action should be traceable to an authorized user decision and external record ID.
12. Workflow 2 — SEO to publishing (second pilot)
Goal: Convert verified SEO opportunities into high-quality, source-backed content while protecting URLs, brand voice, site quality, and publication controls.
```mermaid
flowchart LR
  A[GSC + analytics evidence] --> B[Topic scoring]
  B --> C[Research source pack]
  C --> D[Outline and draft]
  D --> E[Independent editorial fact check]
  E --> F[Metadata, image, schema, links]
  F --> G[Sanity draft]
  G --> H[Astro preview & automated QA]
  H --> I{Approval gate}
  I -->|Approved| J[Publish + deploy/revalidate]
  J --> K[Live verification + measurement]
  I -->|Not approved| L[Return for revision]
```
Content record: content ID, target keyword/topic, source links with dates, claim ledger, draft ID, Sanity document ID, slug, canonical, metadata, image provenance and rights, schema checks, preview URL, build/tests, approvals, publish status, live URL and results.

Important constraints:
- Preserve existing root-level article URL conventions and check for duplicate slugs before publishing.
- Keep existing Sanity and Markdown/MDX route ownership explicit.
- Do not fabricate author credentials, firsthand experience, client outcomes, statistics, or citations.
- Require human review for legal/healthcare/regulatory, financial, security, pricing, customer-result, and reputation-sensitive content.
- Differentiate Sanity published from verified live on the Astro website. A static site may need a build or revalidation.
- Start with research and draft-only automation, then controlled publishing after measurable reliability.
13. Future client lifecycle
The longer-term operating model has six connected stages:
1. Prospect and discover: research similar businesses, verify fit and contact information, check existing CRM and suppression records.
2. Sell and close: draft outreach, capture inbound calls/email, prepare meeting briefs and proposals, track authorized decisions.
3. Onboard and approve: scope, signed agreement, client-provided materials, onboarding tasks and payment status.
4. Build and deliver: project templates, specialist execution, QA, milestones, client approvals and change control.
5. Monitor and maintain: website/application health, analytics freshness, support requests, change requests, invoices and plain-English client updates linked to dashboards.
6. Learn and grow: measure revenue, delivery effort, retention, renewals and referrals; propose better-fit prospects and improve processes.
The customer record chain should maintain stable IDs and source links:

Organization → Contact → Opportunity → Proposal → Agreement → Project → Milestone → Invoice → Client Report → Renewal

This is a proposed shared identity model, not a plan to copy all customer data into one database. Respect tenant boundaries and customer-specific permissions if the platform is later offered commercially.
14. Governance, privacy, safety and cost controls
Permission tiers
1. Read only: default for discovery, analytics, Docs research and audits.
2. Draft/stage: prepare proposals locally or in conversation; creating or changing a draft in an external service is a write and requires explicit authorization.
3. Approved write: perform one scoped and logged action after explicit authorization.
4. Prohibited without separate policy: unsolicited sending, unreviewed publishing, financial changes, destructive SQL, force push, sensitive client data movement, bulk mutations.
Runtime controls
- Define maximum duration, model/tool-call budget, concurrency and bounded retries per workflow.
- Use idempotency keys for repeated webhooks, CRM imports and publish operations.
- Log actor, workflow, tool, source record, timestamps, approval ID, attempted action, result and verification evidence.
- Stop on missing consent, suppression conflict, conflicting source data, invalid credentials, failed QA or unexpected changes.
- Separate client tenants, secrets and permissions; enforce access controls outside of prompts.
- Apply data retention and redaction; do not place real customer records in version-controlled test fixtures.
- Keep previews, staging and production separate.
- Permit rollback of changes when supported; never confuse a test response with a verified production result.
Metrics of value
Measure qualified opportunities, booked meetings, accepted proposals, paid revenue, delivery margin, retention, review corrections, agent failures, approved actions and staff time saved. Treat email opens as a weak engagement signal rather than a primary conversion measure.
15. Execution roadmap and task register
The following phases are sequential gates, not committed delivery dates.
Phase 0 — Read-only environment and access audit
- [ ] Confirm installed VS Code, Node, npm, Git, GitHub CLI, Codex and available extensions.
- [ ] Inspect active Codex MCP entries; identify duplicate or unrecognized configuration settings.
- [ ] Confirm the existing workspace is separate from Hermes; inspect its Git status and preserve existing work.
- [x] Verify GitHub authentication, repository access, and private visibility.
- [ ] Verify current official Superhuman SDK/CLI quickstart and supported agent methods.
- [ ] Document credential ownership and approval requirements (never expose values).
- [ ] Produce an environment-readiness report: verified / unverified / blocked.
Exit criteria: All prerequisites and blockers documented; no system modified.
Phase 1 — Private repository and reproducible IDE
- [x] Verify the existing repository and its private visibility; do not create or reinitialize it.
- [ ] Initialize minimal TypeScript project with pinned SDK and lockfile.
- [ ] Add README, project-specific AGENTS.md, architecture decision record and .gitignore.
- [ ] Create dedicated VS Code profile and minimal recommended extensions.
- [ ] Configure branch/PR controls, secret scanning and typecheck/lint/test CI.
- [ ] Publish a reviewable initialization PR.
Exit criteria: A clean clone can install and run validation without Hermes.
Phase 2 — Superhuman connectivity and agent inventory
- [ ] Authenticate Docs MCP for Codex with least privilege and verify a benign read.
- [ ] Inventory current Go Builder agents: owners, instructions, triggers, connectors, access and status.
- [ ] Identify duplicate roles or unsupported assumptions from the catalog.
- [ ] Record whether the SDK can manage, copy or migrate any existing Builder definitions; do not assume export functionality.
- [ ] Define a standard versioned agent specification and evaluation format.
Exit criteria: Verified connectivity and an actionable agent catalog; no agent deleted or changed.
Phase 3 — Reuse-first read-only proof of concept
- [ ] Select an approved synthetic Superhuman Doc and verify read-only access.
- [ ] Verify the existing Docs Readiness Check Go agent’s live settings, permissions, and execution; otherwise use a documented manual handoff.
- [ ] Test source retrieval, missing or conflicting data, repeated runs, and unauthorized-action refusal.
- [ ] Record run ID, source references, timestamps, status, evidence, and limitations without an unauthorized external write.
Exit criteria: A review-ready, evidence-backed result with no unapproved external action; use an SDK only if a verified need arises later.
Phase 4 — Sales-to-onboarding pilot
- [ ] Define source-of-truth records and normalized IDs for Mail, Close, Docs and ClickUp.
- [ ] Add read-only access and verify deduplication/suppression queries.
- [ ] Produce approved email/proposal drafts without sending.
- [ ] Add explicit approval gate and single authorized update path.
- [ ] Record workflow transitions, retries, exceptions and audit trail.
- [ ] Test duplicate, ambiguous, failed and unauthorized cases.
Exit criteria: One traceable lead-to-onboarding process demonstrated with controlled side effects.
Phase 5 — SEO-to-publishing pilot
- [ ] Reconcile existing Astro routes, root slugs, Markdown/MDX pages and Sanity content ownership.
- [ ] Verify data freshness and read-only retrieval from GSC, GA4, Clarity and/or Supabase.
- [ ] Implement topic sourcing, evidence pack, writing, editing, metadata and schema checks.
- [ ] Create Sanity drafts and preview checks with scoped credentials.
- [ ] Add approval-controlled publication, rollback plan and live verification.
- [ ] Measure quality, error rate and review burden before expanding autonomy.
Exit criteria: Source-backed article can progress from opportunity to verified draft/preview and approved publication without unreviewed live changes.
Phase 6 — Controlled expansion
- [ ] Add weekly/monthly client reporting with linked dashboards and data freshness indicators.
- [ ] Add inbox-based client change-request intake and scope classification.
- [ ] Add payment/milestone reminders from approved finance source records.
- [ ] Improve prospect research using verified ideal-customer and conversion evidence.
- [ ] Add new connectors only when one measured workflow requires them.
- [ ] Consider automation of low-risk actions only after reliability metrics justify it.
16. Outstanding questions and validation risks
These are not reasons to delay Phase 0; they are items Phase 0/2 must resolve:
- Which Superhuman plan, Builder features and SDK capabilities are available in the specific workspace?
- Can any Builder-created agent be exported, copied, or managed programmatically? The conversation did not verify an automated migration path.
- Which MCP servers are already installed and authenticated in Codex, rather than solely in ChatGPT or Go?
- Are any SDK-related repos forked from unrelated Coda-era packages, creating terminology/version confusion?
- What is the minimal workflow orchestration implementation that meets ZiaFlow's requirements without another complex framework?
- Which analytics connectors are verified and fresh enough for decisions?
- What approvals and client-consent rules are required for prospecting, customer communications and content?
- Which existing Go agent responsibilities overlap based on actual instructions/tools, rather than similar names?
- Which Windows VS Code/Codex settings still need cleanup from previously observed deprecated configurations?
17. Immediate next action
Review and validate the local foundation, then seek approval for the reuse-first read-only pilot. Do not use ziaflow-agents as the parent, dependency, or source of environment configuration.
Ready-to-paste Codex task
Review my Windows VS Code and Codex environment for a new, standalone project named ziaflow-superhuman-platform. It must be completely independent of Hermes and ziaflow-agents. Inspect installed Node/npm/Git/GitHub CLI/Codex versions, VS Code extensions, existing Codex MCP entries, Superhuman SDK availability, and the existing workspace at C:\Users\jerem\ziaflow superhuman platform. Verify current official SDK and MCP commands. Verify access and private visibility for https://github.com/ziaflow/ziaflow-superhuman-platform and inspect the existing Git status and remote. Then produce a read-only readiness report, a minimal repository initialization plan, recommended extension list, credential and permission boundaries, and a first reuse-first read-only pilot test plan. Do not install, modify, clone over files, register credentials, create repositories, upload agents, send messages, or deploy anything. Separate verified findings, assumptions, blockers and proposed changes.

18. Reference documentation and source provenance
Official resources to revalidate during setup
- Superhuman SDK quickstart: https://head.coda.io/packs/build/latest/agents/tutorials/quickstart/
- Superhuman SDK CLI reference: https://head.coda.io/packs/build/latest/reference/cli/
- Superhuman Docs MCP documentation: https://help.superhuman.com/hc/en-us/articles/46210076980365-Connect-to-the-Superhuman-Docs-MCP
- VS Code MCP documentation: https://code.visualstudio.com/docs/agent-customization/mcp-servers
Materials reviewed
- User-uploaded November 17, 2026 conversation transcript covering Go Builder, Packs SDK, MCP, Codex, agent inventory, a content swarm, and end-to-end agency workflows.
- Current conversation decisions on project independence, proposed setup, repository review, and final requirement to keep this project standalone.
- Read-only connected GitHub repository listing and targeted root-file/manifest inspections performed in this conversation.
Evidence note: Repository contents and earlier conversation claims are not equivalent to verified laptop installation, active cloud deployment, successful Go agent installation, validated credentials, or live integration behavior. This document intentionally labels those as unverified until tested.
19. One-sentence project charter
Build a secure, independent, version-controlled Superhuman Go agent engineering platform that uses VS Code, Codex, the Superhuman SDK, MCP and approved business-system integrations to automate ZiaFlow's client lifecycle through observable, testable workflows with explicit control over customer communications, production publishing and financial actions.
