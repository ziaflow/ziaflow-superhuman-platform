# Project instructions

## Boundaries

- Keep this project independent of Hermes and `ziaflow-agents`: do not use their runtime, profiles, configuration, secrets, or databases.
- The website repository owns website code and deployments. Do not change it as part of work in this repository without explicit authorization.
- Preserve existing work and treat the project plan as a proposal, not proof that integrations are operational.

## Development

- Inspect existing code and reuse project conventions before adding dependencies or abstractions. Prefer TypeScript for new connector code unless an established project convention calls for another language.
- Keep changes focused. Validate external inputs, handle failures, and avoid logging secrets or private customer data.
- Add meaningful tests for non-trivial behavior and run checks appropriate to the change. Document limitations and any checks that could not run.
- Set execution budgets and bounded retry limits for workflows; stop on exhausted limits.
- Use idempotency and duplicate checks before repeated or consequential actions.
- Record run IDs, timestamps, source and evidence references, status, and applicable approval and action results in authorized audit records.
- Do not commit credentials, local logs, real customer data, or generated artifacts. Use synthetic fixtures.

## Permissions and actions

- Use the least privilege needed and read-only access for discovery. Verify actual permissions rather than relying on agent instructions to enforce them.
- Do not modify global Codex or MCP settings without separate authorization. Do not reuse credentials from Hermes or the website.
- Obtain explicit authorization for external writes, including creating external drafts, sending messages, updating business records, publishing, deploying, and registering or installing agents. Follow any narrower user instruction for commits, pushes, or other actions.
- Report evidence, failures, and unverified assumptions accurately; never claim an action succeeded without verification.
