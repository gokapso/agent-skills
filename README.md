# Kapso for coding assistants

![Kapso Agent Skills and Project MCP in a terminal with the prompt “Help me send my first WhatsApp message.”](assets/kapso-agent-skills.svg)

Use WhatsApp from Codex, Claude Code or Cursor. [Kapso](https://kapso.ai) gives your team an inbox and lets your app send and receive messages, route conversations and run automations. This plugin connects your assistant to **one Kapso project** through [Project MCP](https://docs.kapso.ai/docs/whatsapp/mcp). Five skills help it decide what to do with the tools you grant.

**New to Kapso?** Try a message on your own phone. You can start without a business number, Meta setup, API key or application code.

> I’m new to Kapso. Help me test WhatsApp on my own phone. Check which project is connected and walk me through sandbox activation. Wait for me before sending.

## Install once

Pick one route. If you already use the Kapso plugin from [agent-plugins](https://github.com/gokapso/agent-plugins), avoid installing both versions in the same profile.

**Using a ZIP or local checkout?** In the marketplace command for your client, replace `gokapso/agent-skills` with the absolute path of the extracted directory containing this README. The plugin install command stays the same.

### Codex

```sh
codex plugin marketplace add gokapso/agent-skills
codex plugin add kapso@kapso-skills
```

Open a new session and connect Kapso. If the CLI still needs sign-in, run `codex mcp login kapso`.

### Claude Code

```text
/plugin marketplace add gokapso/agent-skills
/plugin install kapso@kapso-skills
```

Use `/reload-plugins` or restart Claude Code. Open `/mcp` and authenticate the Kapso server.

### Cursor and other clients

In Cursor, use `/add-plugin /absolute/path/to/agent-skills` from a local clone. For hosts that install skills separately, use the [Agent Skills](https://agentskills.io) folders under [skills/](skills) or run the following inside your project.

```sh
npx skills add gokapso/agent-skills
```

The standalone installer adds instructions only. Reuse an existing Project MCP connection or add an HTTP server named `kapso` at `https://api.kapso.ai/mcp`. [Manual client setup](https://docs.kapso.ai/docs/build-with-ai#connect-a-coding-assistant) includes Codex, Claude Code and Cursor.

## From signup to a verified reply

1. **Sign in or create an account.** Use the browser opened by your assistant or [open Kapso](https://app.kapso.ai). Verify your email if prompted and finish onboarding. Select your project in the connection prompt. If a team project is missing, ask an owner for project membership. Inbox-only access is insufficient.
2. **Choose permissions.** Read only is enough to look around. For a full sandbox test choose Custom and allow number reads and tester creation, conversation reads and sending messages. [Permission details](https://docs.kapso.ai/docs/whatsapp/mcp#permissions) explain what each grant covers. Keep credentials in the browser.
3. **Check the project.** Paste the starter prompt above. Confirm the project name before making changes. Zero business numbers is expected for a new project.
4. **Activate your phone.** Ask the assistant to add your WhatsApp number with country code, or enter it privately in **Phone numbers → Sandbox → Add session**. Open the WhatsApp link and send the activation code from that phone within 15 minutes. Keep the code private. Activating a phone already used in another project's sandbox moves it here and closes its previous sandbox conversations.
5. **Receive one reply.** Send “Hi” to the sandbox from your phone. [Delivered test messages can consume project credits](https://docs.kapso.ai/docs/whatsapp/meta-message-billing#sandbox-service-messages). When ready, ask the assistant to send a single reply.

   > Send “Hello from Kapso” once from the sandbox to the tester I just activated. Verify delivery and tell me if the result is still pending.

   Look for that exact text on your phone. The activation confirmation is separate. If the send times out, check the conversation before trying again.

If your client lacks MCP, you can do the same [sandbox setup](https://docs.kapso.ai/docs/how-to/whatsapp/use-sandbox-for-testing) in the dashboard and reply in Inbox. Without a phone, [test an internal thread](https://docs.kapso.ai/docs/inboxes/start-without-whatsapp). Neither path connects a live business number.

## What to build next

| Ask your assistant | Skill |
| --- | --- |
| “I have no account yet. How can I try this?” | [Start with Kapso](skills/start-kapso/SKILL.md) |
| “Help each shop in our app connect its own number and receive webhooks.” | [Integrate WhatsApp](skills/integrate-whatsapp/SKILL.md) |
| “Draft a returns assistant. This line also gets invoices.” | [Automate WhatsApp](skills/automate-whatsapp/SKILL.md) |
| “My message was accepted but never arrived. Trace it without resending.” | [Diagnose delivery](skills/observe-whatsapp/SKILL.md) |
| “Can our voice agent answer calls on this number?” | [Integrate calling](skills/integrate-whatsapp-calling/SKILL.md) |

For production, [choose a number](https://docs.kapso.ai/docs/how-to/whatsapp/connect-whatsapp), confirm its owner and verify which handlers will answer before enabling live traffic. Sandbox activation does not validate templates or calls.

## Upgrading

The four original skill names remain available. Project MCP now provides the authenticated tools and their current input formats. This package includes no API client scripts. Keep the [Kapso CLI](https://docs.kapso.ai/docs/whatsapp/cli) for local workflows and functions, and use the [API](https://docs.kapso.ai/api/introduction) or an SDK for your application's runtime.

If CI or a local integration calls `skills/*/scripts` directly, pin [the previous tree](https://github.com/gokapso/agent-skills/tree/415c1b4d90af6f3e60c1e825f0f4f2bfd6b70dfd) until migrated. Check file uploads, template media and workflow variables individually. Tool coverage depends on your project and permissions.

## Development

Run `node --test` with Node 20+ for offline checks. For behavioral checks, use Claude Code with plugin eval support. The command below uses mock MCP tools, makes paid model calls and keeps reports local.

```sh
claude plugin eval . --ablation none --runs 1 --no-publish --allow-tools 'mcp__plugin_kapso_kapso__*'
```

Run only the first-message and delivery checks by adding `--tag messaging` before `--allow-tools`. Keep customer data out of [evals/](evals). Their reduced tool schemas and responses are synthetic fixtures. Never point the evaluation at a real server.

The plugin loads [skills/](skills) on demand. The same folders also work as standalone skills. Connecting just the MCP URL gives you tools. This repo does not change the remote server's skill discovery capabilities.
