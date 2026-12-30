---
name: integrate-whatsapp-calling
description: Enable or troubleshoot WhatsApp voice calls with Kapso, including inbound answering, outbound consent, WebRTC audio, voice agents, recordings and transcripts.
---

# Connect WhatsApp calls

Use Kapso Project MCP first. Confirm the project with `status`, resolve the intended number and use `inspect_whatsapp_calling` when available. Check [current eligibility and setup](https://docs.kapso.ai/docs/whatsapp/calling/overview). Calling requires an eligible dedicated Cloud API number. The sandbox cannot place calls and coexistence numbers keep calling in the WhatsApp Business App.

Use [browser sign-in](https://docs.kapso.ai/docs/whatsapp/mcp) if disconnected. Respect tool permissions. The application's calling service uses its own server credentials. Never ask for tokens in chat. Settings changes, permission requests, live calls and recording each need appropriate authorization.

## Choose who answers

Inspect the current answering mode and the user's voice provider before changing routing. Choose one handler for inbound calls. Kapso handles signaling and call actions. A media server or [voice agent](https://docs.kapso.ai/docs/whatsapp/calling/voice-agents) must carry the audio.

- **Inbound** — follow the [receive calls guide](https://docs.kapso.ai/docs/whatsapp/calling/receive-calls). Verify signed events on the raw body. Preserve messaging subscriptions and process all changes once. Route events for a call ID to the worker that owns its live WebRTC peer. Answer the caller's offer with that peer's actual session description.
- **Outbound** — check `check_whatsapp_call_readiness` for the specific conversation and follow the [outbound guide](https://docs.kapso.ai/docs/whatsapp/calling/outbound-calls). Verify current permission to start a call, eligibility and billing. A sent permission request is not approval. Apply the remote answer to the existing outbound peer. Reconcile a timeout before redialing.
- **Call ended** — close the call on both sides and release the session. Ignore late events that would reopen it. Handle [recordings and transcripts](https://docs.kapso.ai/docs/whatsapp/calling/recordings-and-transcripts) separately with explicit opt-in and private storage.

## Verify the result

Correlate webhook events, provider session and call log by call ID. A completed record can include an unanswered call. For an authorized live test check pickup, two-way audio and hangup. If signaling works but sound fails, inspect transport connectivity, codec, sample rate and both audio directions. A reachable HTTPS endpoint alone says nothing about the media path. Report which checks actually ran.
