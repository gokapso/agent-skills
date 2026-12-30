---
name: start-kapso
description: Use before any Kapso WhatsApp sandbox task, including checking tester status, activation and sending a test. Covers signup, connecting Project MCP and trying WhatsApp without a business number. Shared chats allow only masked status, never session lookups or sends.
---

# First WhatsApp exchange

Meet the user where they are. Kapso lets an app or team send and receive WhatsApp messages, automate replies and bring people into the same inbox. If they're exploring, explain how that fits their use case. They can plan without an account. For a first test, offer a reply to their own phone through the shared sandbox. No business number, Meta setup or application code is needed.

**Shared chat or public transcript? Stop at `status`.** Never call `list_whatsapp_sandbox_sessions`, `create_whatsapp_sandbox_session` or send from that chat. The tools can expose codes, links and other testers' numbers before you write a reply. The summary cannot identify the intended tester. Direct the person to **Phone numbers → Sandbox** privately to check or activate their session and resume in a private conversation.

## Connect the right project

1. If Kapso Project MCP is available, call `status` with no arguments. Identify the project by name. Zero connected numbers is normal for a sandbox. A Docs, Badge or Inbox connection serves a different purpose.
2. If disconnected, have the user open the host's Kapso connection, sign in or create an account, complete any email verification and choose their project in the browser. For manual setup use [Project MCP](https://docs.kapso.ai/docs/whatsapp/mcp) at `https://api.kapso.ai/mcp`. If needed, finish onboarding at [Kapso](https://app.kapso.ai) and reconnect. A missing project may need an invitation as a project member. Inbox-only access is insufficient.
3. Resume with `status` after connection. Stop on the wrong project. Use the client's current tools and schemas. Read-only access works for inspection. Request only missing permissions for the next action. Never ask for credentials in chat or switch credentials to bypass a denial.

If the client cannot use MCP, guide the person through **Phone numbers → Sandbox → Add session** in the dashboard. They can read and reply in Inbox. Keep track of which steps they must verify.

## First test in a private conversation

- Establish the intended tester and permission to add them. Use their WhatsApp number with country code or let them enter it privately in the dashboard. Session lists cover this project only. Never infer whether the phone is registered elsewhere. Before activation, warn that if it is already active in a different project, activation moves sandbox traffic here and closes its previous sandbox conversations.
- Check `list_whatsapp_sandbox_sessions` for that exact phone. The summary in `status` can be masked or incomplete. Reuse the active session or unexpired pending one. If absent and authorized, call `create_whatsapp_sandbox_session`. Numbers read/write covers listing and creation. Avoid exposing other testers.
- For pending activation, direct the tester privately to the returned WhatsApp link or the dashboard. They must send the code from the registered phone within 15 minutes. Keep codes and links out of shared chats and logs. Wait for them, then recheck. If expired, create a fresh session for that tester. If active but the 24-hour window is closed, have them send “Hi” to the sandbox and verify it reopened. No templates in the sandbox.
- Before sending, verify an active matching tester, an open window, the sandbox sender ID from a fresh `status`, and authorization for the recipient and text. A test reaches a real phone and [may consume project credits](https://docs.kapso.ai/docs/whatsapp/meta-message-billing#sandbox-service-messages). An open window permits a reply but says nothing about cost. Never claim a free test or a charge without billing evidence. If they only requested setup, stop here.
- For an authorized test, call `send_whatsapp_message` once with the explicit sandbox `phone_number_id`, tester as `to` and agreed text. Sending needs message-send permission. Never substitute a live sender. If permission is missing, offer to finish in Inbox.
- Check the returned ID with `get_whatsapp_message` when conversation reads are available, or ask the tester to confirm receipt. Report accepted, delivered, failed or still unverified. For an uncertain send, inspect recent messages before considering any retry. Address a credit error in the dashboard without purchasing anything.

Offer a next step tied to the user's goal, such as receiving an inbound event, testing a draft assistant or [connecting a business number](https://docs.kapso.ai/docs/how-to/whatsapp/connect-whatsapp). A successful sandbox test leaves production unchanged.
