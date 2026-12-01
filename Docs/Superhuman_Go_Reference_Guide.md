# Superhuman Go reference guide

Last reviewed: November 29, 2026. This guide summarizes user-provided Superhuman help articles and SDK documentation. Product features, availability and account permissions can change; follow the linked documentation and verify the account before acting. Descriptions of product features are not evidence that they are enabled or working in this project.

## Go, agents and connectors

Superhuman Go is available on the web at [go.superhuman.com](https://go.superhuman.com/), through Windows and Mac clients, Chrome and Edge extensions, and mobile apps. Grammarly desktop and browser clients can also expose Go when enabled. Agents perform specialized tasks; connectors let them use connected services. The supplied [Go app guide](https://help.superhuman.com/hc/en-us/articles/47423940514317-Superhuman-Go-app-guide) and [agents and connectors guide](https://help.superhuman.com/hc/en-us/articles/46242137727757-Explore-Superhuman-Go-agents-and-connectors) describe the interfaces and prerequisites. Plan and rollout restrictions may apply.

## Create and edit agents in Go

The supplied [agent builder guide](https://help.superhuman.com/hc/en-us/articles/47453035724685-Create-and-configure-agents-with-the-agent-builder) says Go's own chat can create or update an agent from natural-language instructions, and the visual builder can be used to inspect and refine it. These are two interfaces for the same kind of builder agent. Availability varies by plan and rollout.

1. In Go, ask to create an agent, or open the menu, hover over **Agents**, select **+**, and choose **Create an agent**.
2. Set its name, description, main instructions and tools. The description should make clear when the agent should be used.
3. Add a routine for each separate automatic job. A routine has a name, a trigger and optional routine-specific instructions. Both the main and routine instructions apply when it runs.
4. Save the agent, then test a narrow scenario and inspect the result. Reopen the builder to edit its settings.

The guide lists scheduled, while-writing, Mail received/sent/label-added, and Slack mention/message triggers. Access and trigger availability must be checked in the actual account. In Tools and Access, the guide lists Web, Superhuman Docs and Superhuman Mail & Calendar, plus other connections. Enabling a tool may grant the agent access to sensitive data or actions: inspect actual permissions and use the least access needed.

Adding a published agent can produce either an installation that stays in sync or an editable copy, depending on how it is shared. Do not assume every listed agent is editable or that two similar agents have the same configuration.

## Code-defined agents in VS Code

The [SDK quickstart](https://docs.superhuman.com/packs/build/latest/agents/tutorials/quickstart/) describes a separate code-defined path: create an agent with `sdk.newAgent()`, set instructions and tools, and optionally define routines. The [CLI guide](https://docs.superhuman.com/packs/build/latest/development/cli/) describes developing locally with the Packs SDK and uploading a compiled version. The tutorial lists a Pro or higher plan, Docs workspace Doc Maker access and an installed Go client as prerequisites for its example; confirm current requirements for the intended agent.

This repository has `@superhuman/plugins-sdk` 1.22.0 and an example definition at [agents/vs-code-helper/pack.ts](../agents/vs-code-helper/pack.ts). Its empty tool list does not establish a live Go installation or access to Mail or Docs.

Typical workflow, after permissions and explicit authorization are established:

1. Edit the local definition and validate it with `npx packs validate path/to/pack.ts`.
2. Register a project-specific Docs API token locally, create or link the appropriate Pack, and upload its code-defined version.
3. Install the uploaded agent with `npx packs agent install path/to/pack.ts`, connect the required services in Go, and test an approved scenario. The supplied quickstart says routine changes require uploading and reinstalling the agent to test them.

The SDK documentation says local execution does not emulate the Go agent's LLM or chat behavior. Validation alone cannot prove the workflow works in Go. API token registration writes `.coda.json`; Pack authentication can write `.coda-credentials.json`. Keep credentials out of Git, logs and chat, and do not reuse credentials from other projects. Creating or uploading Packs, installing agents and changing external settings require explicit authorization under this project's instructions.

**Builder agent import is unresolved.** The installed CLI describes `packs clone` as downloading a Pack created in Pack Studio; this does not establish that it can export a Go builder-created agent. The supplied CLI guide also says CLI uploads contain compiled Pack output rather than editable source in the web editor. Do not assume Go builder and repository code stay synchronized.

## Supervised Mail → Docs → reply workflow

Start with an existing suitable agent if its actual settings and permissions support the task. Use one selected email and an approved document or synthetic test data:

1. Read the message and extract its request, relevant facts, open questions and source reference.
2. Search approved Docs and relevant connected sources; use web research where appropriate. Record sources and distinguish verified facts from assumptions or missing information.
3. Prepare a proposed Docs entry for review, including the message reference, evidence, uncertainties and suggested next step.
4. After the required authorization, save the entry, then prepare a reply using the reviewed information. Review the reply and approve any external draft or send separately.

This is a proposed workflow, not a tested automation. Confirm actual Mail and Docs permissions, duplicate handling, audit evidence, limits, and trigger behavior before enabling an automatic routine. Instructions alone do not enforce permissions.

## Slack routines

The supplied [Slack triggers guide](https://help.superhuman.com/hc/en-us/articles/47551070468237-Add-Slack-triggers-to-your-custom-agent-s-routine) describes two triggers for selected public channels: **Agent mentioned** and **Message received**. The latter can match an optional case-insensitive exact text string, or respond to all new messages if no keyword is set. Mention triggers require a Slack workspace that supports user groups and permission for the Go Slack app to create them.

In agent settings, add a routine, select the Slack trigger, workspace and channels, configure who can run it and any thread options, then save both the routine and the agent settings. Add the Go bot to the channel. Test only with an authorized message; automated replies and changes to channel access need the appropriate authorization.

## Observed project status

- November 29, 2026: `packs whoami` reported a missing API token in the current CLI environment.
- The local VS Code helper validation failed with a filesystem access error. Its manifest and the SDK file named in the error were present; the cause was not established.
- The connected Mail and Docs tools had previously completed read-only calls in this session. That does not establish that a Go agent has those connections, permissions or working routines.
- Live Go agent settings, builder-agent export, and end-to-end Mail-to-Docs-to-reply behavior remain unverified.

## Official reference directory

- [Superhuman Go help categories](https://help.superhuman.com/hc/en-us/categories/46129464738317-Superhuman-Go): desktop, browser extension, Android, iOS, deployment and standalone Grammarly features.
- [Agents help categories](https://help.superhuman.com/hc/en-us/categories/46129413676173-Agents): agents, connectors, Docs writing surface and AI features.
- [Install Go for Windows and Mac](https://help.superhuman.com/hc/en-us/articles/46507570953613-Install-Superhuman-Go-for-Windows-and-Mac) · [Desktop user guide](https://help.superhuman.com/hc/en-us/articles/46507604484749-Superhuman-Go-for-Windows-and-Mac-user-guide) · [Apps Manager guide](https://help.superhuman.com/hc/en-us/articles/46548393974029-Superhuman-Apps-Manager-user-guide) · [Choose where Go works](https://help.superhuman.com/hc/en-us/articles/46507676070669-Choose-where-Superhuman-Go-for-Windows-and-Mac-works) · [Use Grammarly and Go together](https://help.superhuman.com/hc/en-us/articles/46507655997069-How-to-use-Grammarly-and-Superhuman-Go-for-Windows-and-Mac-together).
- [Install the browser extension](https://help.superhuman.com/hc/en-us/articles/46550681421965-Install-the-Superhuman-Go-browser-extension) · [Browser extension guide](https://help.superhuman.com/hc/en-us/articles/46550769535117-Superhuman-Go-browser-extension-user-guide) · [Inline Intelligence](https://help.superhuman.com/hc/en-us/articles/47683183003789-Get-started-with-Inline-Intelligence) · [Google Docs support](https://help.superhuman.com/hc/en-us/articles/46550812507789-Does-Superhuman-Go-support-Google-Docs).
- [Go for Android](https://help.superhuman.com/hc/en-us/articles/48484443909517-Get-started-with-Superhuman-Go-for-Android) · [Go for iOS](https://help.superhuman.com/hc/en-us/articles/48093779871117-Get-started-with-Superhuman-Go-for-iOS).
- [Deploy Windows](https://help.superhuman.com/hc/en-us/articles/46518959873293-Deploy-Superhuman-Go-for-Windows) · [Deploy Chrome](https://help.superhuman.com/hc/en-us/articles/49117121316877-Deploy-Superhuman-Go-for-Chrome) · [Deploy Edge](https://help.superhuman.com/hc/en-us/articles/49116932904589-Deploy-Superhuman-Go-for-Microsoft-Edge).
- [Manage Go settings](https://help.superhuman.com/hc/en-us/articles/48814355843469-Manage-Superhuman-Go-settings) · [Manage agents](https://help.superhuman.com/hc/en-us/articles/48805753701773-Manage-Superhuman-agents) · [Configure connectors](https://help.superhuman.com/hc/en-us/articles/48811977458317-Configure-Superhuman-connectors) · [Control agent use in Docs](https://help.superhuman.com/hc/en-us/articles/46242074083341-Control-which-AI-agents-your-team-can-use-in-docs).
- [Superhuman Docs writing surface](https://help.superhuman.com/hc/en-us/articles/46242075007373-Docs-Grammarly-s-new-AI-writing-surface) · [Share docs](https://help.superhuman.com/hc/en-us/articles/46242078823693-Share-your-docs) · [Reading assistance](https://help.superhuman.com/hc/en-us/articles/46242112472461-Reading-assistance-for-Superhuman-Go-Ask-Go-Translate-Explain) · [Standalone Grammarly apps](https://help.superhuman.com/hc/en-us/articles/49000721308173-Install-standalone-Grammarly-apps).

An existing Docs page, [Superhuman Go — Agents and Connectors](https://docs.superhuman.com/d/_d6oOD9I9yvu/Superhuman-Go-Agents-and-Connectors_su5dhFKi), is in the ZiaFlow Superhuman Platform document and could be extended with an approved version of this guide. It was not changed as part of preparing this local reference.
