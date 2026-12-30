---
name: automate-whatsapp
description: Design, build or change Kapso WhatsApp agents, inbox handoffs, workflows, functions and Project Event triggers. Use for routing or automating conversations, including edits to local Kapso workflow code.
---

# Build a WhatsApp automation

Before designing a WhatsApp automation, ask what else the number is used for and where a person should receive the case, skipping anything the merchant has already explained.

For advice, answer the scenario first. Keep the stated routing and scope. Ask about a secondary topic only if its answer changes the requested design. For project work, use Kapso Project MCP first. Check `status` and inspect the relevant number, existing triggers, inbox owners and drafts before changing routing. If disconnected, use [Project MCP sign-in](https://docs.kapso.ai/docs/whatsapp/mcp). Respect the granted tools and permissions. A design request stops at a design.

## Choose what handles each turn

- An **inbox agent** can recognize intent on a mixed line, accept an answer given early, follow a change of subject and return to the original topic. Specify what it may decide, what it should quote exactly and when a person takes over.
- A **workflow** fits a defined sequence or a reliable event. A wait can capture the very next message, including an unrelated invoice request. Check relevance before saving it as the answer. For a fixed intake on a dedicated line, a greeting may be enough to start.
- Combine them when conversation leads to a deterministic action. Use a function or the merchant's backend for live prices, stock and confirmed bookings. Check ambiguous outcomes before repeating a write. An event can trigger multiple workflows and real sends.

## Make and verify the change

Use the live tool schema. For a new draft leave numbers, default ownership and triggers disconnected unless requested. Check for existing handlers that could reply twice. For edits, read the current definition and revision. Preserve unrelated nodes and connections. Change a replaced step and its incoming and outgoing edges together. On conflict, fetch the latest version and reapply only the requested change if it still makes sense.

For a source-controlled project, follow the [local workflow guide](https://docs.kapso.ai/docs/workflows/build-locally). Check the linked project and local changes before pulling. Edit the source, run `kapso build` and inspect `kapso push --dry-run`. Keep remote changes within the authorized scope and avoid competing edits through MCP.

Read back what was saved. Test with synthetic inputs in an isolated environment when available. Try the answer in the opening message, an interruption and a next-day reply. Check the recorded value, the thread and the actual owner after [handoff](https://docs.kapso.ai/docs/agents/guides/human-handoff). An unassigned team queue differs from a named reviewer. Report what remains untested, especially routing after a thread closes. Publishing, connecting a live trigger and running a sending workflow require explicit scope.
