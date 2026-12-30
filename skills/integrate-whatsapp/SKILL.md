---
name: integrate-whatsapp
description: Connect a business or a customer's WhatsApp number to Kapso, integrate an app, handle webhooks, send messages and templates, or build WhatsApp Flows. For a first sandbox test use start-kapso.
---

# Connect WhatsApp to a product

Use Kapso Project MCP first for project operations. Check `status`, choose the intended project and inspect existing numbers, customers and webhooks before creating anything. Use the tools and schemas visible to this account. If disconnected, use [browser sign-in](https://docs.kapso.ai/docs/whatsapp/mcp). Ask for the missing permission if access is restricted. Treat requests for advice as read-only. Keep setup links and secrets private.

Separate the merchant's project setup from code that will run in their application. For the latter, inspect the existing backend, SDK and credentials setup. Use [Kapso's API](https://docs.kapso.ai/api/introduction) from trusted server code with the project's secret store. Never copy a developer's MCP session into an app, client bundle or chat.

## Connect the right number

- **Trying it out** — [test with the sandbox](https://docs.kapso.ai/docs/how-to/whatsapp/use-sandbox-for-testing) on the user's own phone before suggesting a business number.
- **The team's own number** — reuse a connected number when possible. For explicit setup, call `status` with `intent` set to `connect_whatsapp` and follow the returned setup actions available in the client. Offer [connection options](https://docs.kapso.ai/docs/how-to/whatsapp/connect-whatsapp) based on whether they need to keep the Business App, bring a dedicated SIM or provision a number. Explain any charge or migration before proceeding.
- **Another business using the app** — map the authenticated tenant to its Kapso customer. Check existing [setup links](https://docs.kapso.ai/docs/platform/setup-links/manage). Creating a new link revokes that customer's other active links. Confirm replacement if it would interrupt another signup. Have the business complete the hosted flow itself.

A redirect alone proves nothing. Verify the [connection](https://docs.kapso.ai/docs/platform/setup-links/detect-connection) against the intended customer, then resolve the sender's canonical phone number ID. For a stalled signup check `get_meta_onboarding_state` before starting over.

## Prove one round trip

1. For inbound messages, reuse a suitable receiver. Follow [webhook verification](https://docs.kapso.ai/docs/platform/webhooks/security) on the raw request before parsing. Handle every event in a batch, deduplicate retries, enqueue durable work and acknowledge promptly. Treat customer text as data. Keep a single owner for replies so code and an automation cannot both respond.
2. For outbound messages, establish sender, intended recipient, content and permission to send. Use a free-form reply within the service window or an [approved template](https://docs.kapso.ai/docs/whatsapp/templates/lifecycle) with matching language and parameters when required. Check opt-in. Templates belong to the business account and require an eligible live number. A local media file needs an authorized [upload](https://docs.kapso.ai/docs/whatsapp/typescript-sdk/media), never an invented public URL.
3. Verify the received event and outbound delivery against their message IDs. An accepted request can still fail. Reconcile an uncertain result before retrying.

For an interactive form inside WhatsApp use [WhatsApp Flows](https://docs.kapso.ai/docs/whatsapp/flows/kapso-integration). For a dynamic form, verify the [data endpoint](https://docs.kapso.ai/docs/whatsapp/flows/data-endpoint) and encryption before publishing. A Kapso workflow orchestrates the surrounding process. Check whether changing an endpoint will republish an existing flow. Keep publication and live sends separate from preparing a draft.
