# Kapso for Agents

![Kapso Agent Skills and Project MCP](assets/kapso-agent-skills.svg)

Connect your agent to [Kapso](https://kapso.ai) to send WhatsApp messages, build automations, debug delivery and set up voice calls. The plugin includes [five skills](skills) and [Project MCP](https://docs.kapso.ai/docs/whatsapp/mcp).

## Install

**Codex**

```sh
codex plugin marketplace add gokapso/agent-skills
codex plugin add kapso@kapso-skills
```

**Claude Code**

```text
/plugin marketplace add gokapso/agent-skills
/plugin install kapso@kapso-skills
```

**Grok Build**

```sh
grok plugin install gokapso/agent-skills --trust
```

**Cursor** — Clone this repo and run `/add-plugin /absolute/path/to/agent-skills`.

**Skills only** — Run `npx skills add gokapso/agent-skills` and [connect MCP separately](https://docs.kapso.ai/docs/build-with-ai#connect-a-coding-assistant).

## Try it on your phone

Sign in or [create a Kapso account](https://app.kapso.ai), select a project and try this prompt in a private chat.

> Help me activate the Kapso sandbox on my phone. Ask before sending one test message, then check delivery.

[Sandbox setup](skills/start-kapso/SKILL.md) requires no business number or API key. [Test messages may use credits](https://docs.kapso.ai/docs/whatsapp/meta-message-billing#sandbox-service-messages).

**Upgrading?** If you call `skills/*/scripts` directly, pin [the previous version](https://github.com/gokapso/agent-skills/tree/415c1b4d90af6f3e60c1e825f0f4f2bfd6b70dfd) until you migrate.
