# Personal operating system: reuse-first plan

Date: November 19, 2026

## Goal and scope

[IDEA.md](../IDEA.md) proposes an on-device daily plan informed by wearable data and calendar load, with a transparent readiness score, focus sessions, and a nightly review. This differs from the existing [agency operations plan](Ziaflow_Superhuman_Platform_Project_Plan.md), which targets client workflows and Superhuman Go. Treat this as a proposed second product direction; preserve the current client-operations app and its data while the direction is decided. Do not assume that a Superhuman agent, live connector, or the earlier plan provides the personal-health features.

## What we have

| Asset | Reuse | Limit |
| --- | --- | --- |
| Local Node server and browser UI | Use the existing localhost app structure, UI conventions, and start/test scripts as a starting point for a separate personal-planning view. | The current UI and workflow are specific to client requests. Keep their state and behavior intact. |
| Deterministic workflow functions and tests | Follow the existing pure-function and synthetic-test pattern for scoring and planning. | `classify`, `createRun`, and `assessTable` do not calculate health readiness or schedule a day; don't repurpose their business-specific rules. |
| Read-only Docs adapter | Reuse its input validation, timeout, bounded pagination, and sanitized error-handling practices where applicable. | This adapter reads Docs, not a wearable or calendar; its live connection and permissions remain unverified. The SDK is installed but an agent is not required for the first milestone. |
| Browser-local history and review controls | Reuse the visible human-review interaction pattern. | Existing localStorage is unencrypted, browser-specific, and can contain client data. Do not put health data in that history or treat it as the requested SQLite timeline. |
| Pilot handoff and evidence rules | Reuse synthetic fixtures, recorded test results, source references, and approval boundaries. | Earlier Go and Docs pilots do not demonstrate the personal operating system. |

Current local evidence: `npm test` passed all six tests on November 19, 2026; these cover client operations and mocked Docs behavior only. No wearable import, calendar integration, SQLite timeline, readiness model, focus runtime, nightly loop, or encrypted sync exists in the reviewed files.

## Recommended sequence

1. **Choose the first personal workflow and data boundary.** Confirm which device and calendar the user actually uses, whether this direction belongs beside the client app, and what local retention/deletion behavior is desired. Inventory available authorized exports and read-only connections before selecting a provider. Start with synthetic data; assess the risks of storing sensitive health and calendar data locally before real data is introduced. Do not connect services or change their permissions as a planning step.
   - Done when: one wearable source, calendar source, local storage location, retention approach, and a concrete daily use case are selected; unknown source capabilities remain explicitly unverified.

2. **Build a small manual daily-plan prototype.** In a separate personal-planning view, accept manually entered sleep duration, HRV, resting heart rate, available hours, existing busy blocks, and desired work/recovery blocks. Produce an editable, review-only proposed day. Start with an explicitly labeled experimental score and visible weights; if inputs or personal baseline are missing, display an insufficient-data state instead of inventing a score. Do not claim that the score is clinically validated, that it diagnoses health, or that fixed hours reliably predict individual peaks. Let the user specify preferred focus windows initially.
   - Done when: synthetic inputs produce a legible plan without overlaps or placement outside the available window; missing/invalid data is explained, and nothing is written to a calendar. Test scoring boundaries, missing inputs, timezone/day boundaries, conflicts, and preservation of the existing client workflow.

3. **Add a minimal local timeline after the prototype proves useful.** Persist only the fields needed for daily entries, review, and source provenance in an on-device SQLite database, with a documented schema/version, data location, backup/export and deletion procedure, and explicit handling of duplicate imports. Evaluate supported Node/SQLite options in the actual environment before adding a dependency. Include timestamps, time zone, units, source, and missingness; keep health records separate from existing client history. Do not claim encryption at rest unless it has actually been implemented and verified.
   - Done when: a restart retains synthetic records, re-importing the same record does not duplicate it, invalid data is rejected, and export/deletion and recovery behavior are tested. No real health data until storage and privacy choices are agreed.

4. **Add one read-only source at a time.** Verify the chosen source's current API/export, platform requirements, permission scope, data definitions, and access costs before implementation. Start with the simplest authorized export or read-only connector and normalize records into the timeline; then add calendar events as busy intervals. Handle missing days, source time zones, revisions, duplicates, revoked access, and bounded retries. Never assume Apple Health is directly available to this Windows app; confirm a practical export or supported bridge first.
   - Done when: synthetic tests plus an explicitly authorized, limited real-data read match the source for a selected date; failures and gaps are visible, and no source records are changed. Record evidence without storing tokens or raw private data in logs.

5. **Add review and focus features only after daily planning works.** Add a local timer and a short end-of-day review with manual notes on completed work, energy, and recovery. Use feedback first to show patterns and suggest adjustable preferences; define and test any later recalibration rule before it changes scores or future plans. Investigate OS/browser permissions and feasibility before promising site/app blocking or automatic activity tagging; make these optional, separate milestones. Ambient audio is optional.
   - Done when: a session and review can be recorded, edited, and revisited locally, and the next plan explains any changes attributable to the review. Verify pause/resume and restart behavior if offered.

6. **Consider automation and sync last.** Only after a useful, trustworthy manual plan exists, evaluate predicted peak windows against the user's feedback, and consider calendar writes with explicit per-action authorization, duplicate checks, and a way to undo changes. Design optional encrypted sync separately, including key management, recovery, device support, conflict handling, and verification; remain on-device until that design is approved and tested. AI agents are optional and should be added only for a demonstrated need, with reviewable outputs and no autonomous external writes.
   - Done when: each enabled capability has a tested failure and recovery path, verified permissions, and a clear approval boundary. Do not market experimental predictions as established health advice.

## First implementable slice

After the product direction and initial inputs are confirmed, implement step 2 using synthetic data only. Deliver a separate view, a small deterministic scoring and scheduling module, and focused tests using the current Node setup. Show inputs, score factors or an insufficient-data explanation, proposed blocks, conflicts, and manual adjustments. Keep all data in memory for this first slice, so persistence and real health-data handling are deliberate later decisions. Demonstrate the existing client app still works.

## Decisions and constraints

- Confirm whether the personal operating system is a new track in this repository or a replacement direction; this plan assumes a separate track that preserves existing work.
- Select a first wearable and calendar, and define what “on-device” means across devices before promising sync.
- Agree what the readiness score is intended to support and how it should respond to missing baselines; start as a transparent, user-adjustable heuristic, not a medical measure.
- Existing project boundaries apply: no Hermes or website dependency, no borrowed credentials, and explicit authorization before external writes, agent registration, publishing, or deployment.
- Live connector access, real device data, source-specific capabilities, model accuracy, blocking permissions, and encrypted storage have not been verified by this review.
