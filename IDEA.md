# ZiaFlow Superhuman Platform

Build an agent-supported operating system that helps small businesses organize their information, coordinate work, and automate routine tasks. ZiaFlow, currently a one-person team, is the first pilot customer. Use the pilot to improve everyday efficiency, then develop a reusable operating system and agents that can be offered to other businesses.

## How it works

Connect the Superhuman platform with the business tools and information a customer already uses. The cloud focus is the Superhuman platform itself: Superhuman Go agents provide the cloud agent capacity, Superhuman Docs is the shared knowledge, records, and review surface, and Superhuman Mail is the communication context and draft surface. Specialized Go agents help find information, prepare work, coordinate handoffs, and surface what needs attention. Most agent capacity is intended to run in these Superhuman cloud services, with a smaller local capacity where useful; other clouds or runtimes are not the default.

Reuse existing agents, documents, integrations, and workflows before building replacements. The installed Superhuman SDK is one development tool, not the product itself. Connections, permissions, agent capabilities, and cloud or local execution must be verified before they are treated as operational.

## What it should help with

- **Sales and client work:** lead intake, relationship context, follow-up drafts, statements of work, onboarding, and client reports.
- **Content and marketing:** research, blog posts, articles, marketing materials, email drafts, and performance reports.
- **Operations and knowledge:** organize files, maintain SOPs and a knowledge base, manage client and internal projects, and track products and tools in use.
- **Business administration:** track invoices, prepare financial insights, and keep appointments and previous meetings accessible.

## Pilot approach

Start with one useful end-to-end workflow in ZiaFlow, selected by the work that currently consumes the most time. Use existing business records as sources, link to evidence, review the result, and measure whether the workflow saves time and avoids repeated work. Expand to additional workflows as they prove useful. The first workflow has not yet been selected.

Agents should operate with appropriate access and human review. External drafts and business-record changes require explicit authorization; sending messages, publishing, and financial actions need the appropriate approval. Keep each customer's data, connections, and permissions separate when developing the product for other businesses.

## Existing work and boundaries

Preserve the existing project and reuse what works. The local client operations MVP and Superhuman SDK are starting points, not evidence of a live end-to-end integration. The project remains independent of Hermes and `ziaflow-agents`; website code and deployments remain in their own repository. Do not use the local Superhuman desktop apps for this workflow; use the connected apps or other authorized integrations.

The earlier personal operating system concept focused on wearable readiness, time blocking, focus sessions, and on-device data. It is a separate idea from this business operating system; its existing plan remains in `Docs/Personal_Operating_System_Plan.md`.
