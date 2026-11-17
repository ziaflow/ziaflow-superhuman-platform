# ZiaFlow Client Operations

A local, deterministic client-request review MVP. It does not connect to Superhuman Docs, email, CRM, ClickUp, Linear, or any external service. No credentials are required.

## Start

Requires Node.js 20 or later. From this directory run:

```sh
npm start
```

Open http://127.0.0.1:4173. Paste a request and optional context, or use the synthetic sample. Generate a proposal and review it; **Approve locally** and **Reject** only change this browser's state. They do not create tasks or send replies.

The context selector includes a Superhuman Docs option, but live retrieval is unavailable: the application has no configured read-only Docs connection. Select Manual to continue. Pasted excerpts and source references are user-supplied, not live retrievals. No document metadata is presented as retrieved.

History is stored in this browser's localStorage and persists across server and browser restarts for the same browser and origin, until browser data is cleared. It is not encrypted, shared, or backed up. Avoid real client or sensitive information on shared devices. Browser storage restrictions or clearing site data may prevent or erase persistence.

Run `npm test` for deterministic workflow tests. The classifier uses simple keyword rules, not AI; priority and missing-information suggestions are heuristic and need human review. The suggested owner is intentionally unassigned. Source references are user-provided and are not independently verified.

The [project plan](Docs/Ziaflow_Superhuman_Platform_Project_Plan.md) describes the longer-term standalone architecture. Follow [AGENTS.md](AGENTS.md) for project boundaries and approval requirements.

For the optional browser end-to-end test, start the app in another terminal and make `playwright-core` and a Chromium executable available. Then run `npm run test:e2e`. If they are not installed in this project, set `PLAYWRIGHT_CORE_PATH` to the existing package's absolute path and `CHROMIUM_PATH` to the browser executable; no application credentials are needed.
