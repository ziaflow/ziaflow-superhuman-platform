# Client Operations MVP — Superhuman Docs handoff

**Status:** Live integration test blocked; implementation and synthetic tests are in place.

**Workspace:** `C:\Users\jerem\ziaflow superhuman platform`  
**Branch:** `feat/client-operations-mvp`  
**HEAD when prepared:** `f191f19`  
**Date:** November 17, 2026

## Current state

The local MVP supports manual request intake, deterministic classification, a task proposal and unsent reply draft, and browser-local approval and history. The Superhuman Docs selector uses a server-side, read-only REST adapter to retrieve page text and a configured table's columns and rows. Its rule-based assessment requires columns named `Status`, `Record Type`, `Owner`, `Next Action`, `Due Date`, and `Acceptance Evidence`.

New Docs runs omit retrieved page text, table values, and assessments from browser-local history. Runs saved by older versions may still contain raw Docs text; their presence has not been checked. Do not delete existing history without approval.

The implementation is in `docs.js`, `server.js`, `workflow.js`, and `app.js`; setup instructions are in `readme.md`. The untracked `Docs/Phase_3_Read_Only_Pilot.md` predates this handoff and must be preserved.

## Synthetic source and acceptance

Use only the authorized synthetic source:

- Document ID: `NoS6G8qbxc`
- Page ID: `section-sduGfKIEgW`
- Table ID: `grid-orulwI25q1`
- Document: [Docs Readiness Check — Synthetic Contest Demo](https://docs.superhuman.com/d/_dNoS6G8qbxc)
- Fixed evaluation time: October 27, 2026, 10:00 AM America/Phoenix.

The user-provided expected fixture has four records: A, B, and C are Active, with Owner, Next Action, and Due Date populated; D is a Template and must be excluded. The expected readiness result is three eligible records and zero findings. These facts are test expectations, not a live retrieval by this Codex session.

The local pilot notes confirm the field names Owner, Next Action, and Due Date in the reported baseline. The live source has not been checked against the adapter's other required column names; compare the returned schema before treating an assessment as valid.

## Evidence and blocker

- At `f191f19`, six automated tests passed, including synthetic retrieval, pagination, error handling, readiness, and completion checks. The local browser workflow passed for manual fallback, mocked Docs context, approval, rejection, history, and mobile width. Those results do not establish a live API connection.
- The user subsequently reported configuring `ZIAFLOW_DOCS_TOKEN`. The Codex process checked its process, Windows user, and machine environment scopes and could not see the variable. It may exist in a different terminal or environment. No token value was printed or requested.
- The server also requires `ZIAFLOW_DOCS_DOCUMENT_ID`, `ZIAFLOW_DOCS_PAGE_ID`, and `ZIAFLOW_DOCS_TABLE_ID` in its process environment. The supplied IDs above have not been configured in a live test process.
- No authenticated request was made in the latest attempt. Authentication, actual column names and IDs, all four live rows, readiness, and live browser-history behavior remain unverified.
- Earlier Codex connected-app calls failed during shared `codex_apps` initialization. The local app's REST integration is separate; do not repeat MCP troubleshooting without new evidence.

## Next steps

1. Start Codex or a controlled test process from the environment where the existing project-scoped read-only `ZIAFLOW_DOCS_TOKEN` is available. Do not paste or print the token, create a credential, or use credentials from another project. Set the three non-secret ID variables above only for that test process.
2. Perform one authenticated, read-only retrieval through the existing adapter. Stop and report the precise sanitized error if authentication or schema validation fails. Do not modify the document, table, permissions, or credentials.
3. Verify document, page, and table IDs; the actual column names; and the four returned row IDs. Assess readiness at the fixed reference time and verify A–C are eligible with zero findings and D is excluded. Record retrieval time, method, results, and evidence references without recording the token or raw customer data.
4. Verify a new browser history entry does not contain retrieved page or table content. Inspect existing history only with appropriate privacy care; do not delete it. Run `npm test` and the existing browser end-to-end test as described in `readme.md`, and report mocked and live results separately.

Do not push, merge, deploy, modify production systems, or add another MCP server. Preserve unrelated work and follow `AGENTS.md`.

## SDK and connection review — November 18, 2026

- Installed `@superhuman/plugins-sdk` 1.22.0 locally, pinned in `package.json` and `package-lock.json`. The SDK CLI reported 1.22.0 and all six existing unit tests passed. Installation used `--ignore-scripts`; the optional native execution environment was not verified. No agent was registered, uploaded, or installed.
- Read-only Docs search and Mail account-list calls both failed during the shared `codex_apps` discovery handshake, before either service returned an account or permission result. This is not evidence of an account or permission failure. A `codex mcp list` attempt did not return, so standalone MCP configuration remains unverified.
- The Docs desktop app displayed an existing ZiaFlow document and its content. The Mail desktop app displayed three account entries and an open mailbox view. These observations do not prove Codex MCP authentication, live data freshness, or effective permissions.
- Docs and Mail tools and bundled Mail skills are exposed in this session, but their live connections remain unverified. Avoid adding duplicate MCPs or skills until the shared startup failure is investigated and the existing connections are tested.
- Next: restore the connected-app startup path, then repeat one read-only Docs search and Mail account-list call. Separately test the existing project-scoped Docs REST adapter using the synthetic fixture and the steps above. Keep credentials private and obtain explicit authorization for external writes.
