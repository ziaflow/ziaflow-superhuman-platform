# ZiaFlow Client Operations

A local, deterministic client-request review MVP. Manual mode needs no credentials. Optional Superhuman Docs page and table retrieval uses the server-side REST API; no email, CRM, ClickUp or Linear integration is included.

## Start

Requires Node.js 20 or later. From this directory run:

```sh
npm start
```

Open http://127.0.0.1:4173. Paste a request and optional context, or use the synthetic sample. Generate a proposal and review it; **Approve locally** and **Reject** only change this browser's state. They do not create tasks or send replies.

To enable Docs mode, provide `ZIAFLOW_DOCS_TOKEN`, `ZIAFLOW_DOCS_DOCUMENT_ID`, `ZIAFLOW_DOCS_PAGE_ID`, and `ZIAFLOW_DOCS_TABLE_ID` in the server process environment before starting it. Use a project-specific read-only REST API token limited to the intended document. Never put a token in browser input, source control, or a shared shell history. The server reads page metadata, paginated plain-text page elements and the configured table schema and rows from the [Superhuman Docs REST API](https://coda.io/developers/apis/v1); other embedded content may be omitted. Retrieval is limited to 10 pages of API results, 100,000 characters, and 10 seconds. Review the source before relying on it. Pasted excerpts and references in Manual mode remain user-supplied. When Docs is unavailable, select Manual to continue.

New Docs runs omit retrieved page text, table values and source assessments from history; older runs may still contain previously saved page text. History is stored in this browser's localStorage and persists across server and browser restarts for the same browser and origin, until browser data is cleared. It is not encrypted, shared, or backed up. Avoid real client or sensitive information on shared devices. Browser storage restrictions or clearing site data may prevent or erase persistence.

Run `npm test` for deterministic workflow tests. The classifier uses simple keyword rules, not AI; priority and missing-information suggestions are heuristic and need human review. The suggested owner is intentionally unassigned. Manual source references are user-provided. Docs source references come from the API. Readiness assessments require Status, Record Type, Owner, Next Action, Due Date and Acceptance Evidence columns; they are rule-based and need review.

The [project plan](Docs/Ziaflow_Superhuman_Platform_Project_Plan.md) describes the longer-term standalone architecture. Follow [AGENTS.md](AGENTS.md) for project boundaries and approval requirements.

For the optional browser end-to-end test, start the app in another terminal and make `playwright-core` and a Chromium executable available. Then run `npm run test:e2e`. If they are not installed in this project, set `PLAYWRIGHT_CORE_PATH` to the existing package's absolute path and `CHROMIUM_PATH` to the browser executable; no application credentials are needed.
