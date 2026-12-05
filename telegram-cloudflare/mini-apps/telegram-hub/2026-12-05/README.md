# Mini-app concept: Bot Operations Approval Desk
Date: 2026-12-05
Status: concept/specification only; not implemented or deployed.

## Problem and audience
Owners of small Telegram communities need a safer way to review an outgoing announcement, verify its destination list, and approve a dispatch before the existing owner-controlled bot command sends it. Primary audience: adult channel/group operators and small support teams (18+).

## Market evidence and competition
- FindMini's 29 Nov 2026 snapshot reports meaningful use in Telegram platform, admins/bloggers, and business/work categories; its search-console sample shows high interest in communication tools. This is directional third-party evidence, not proof of willingness to pay: https://www.findmini.app/read/what-are-telegram-mini-apps/
- Telegram's official Mini Apps documentation describes in-app JavaScript interfaces and WebApp integration: https://blogfork.telegram.org/bots/webapps
- Competitor/adjacent alternatives: Telegram's native admin tools, ControllerBot, Combot, and generic broadcast dashboards. The proposed distinction is a narrow approval/audit workflow, not another general-purpose moderation bot.

## Value proposition
A compact pre-send checklist: compose text, inspect registered destinations, confirm audience count, then explicitly approve. The current Telegram Hub README documents owner-controlled destination registration and notification commands; it does not document this Mini App or an approval queue. This proposal adds a separate interface concept and must not be advertised as active.

## Age suitability and UX flow
18+ operator tool; no child-directed features.
1. Telegram launch and server-side initData validation.
2. Workspace overview with registered destinations (read-only first).
3. Compose announcement with length and destination preview.
4. Explicit confirmation screen showing destinations and estimated message count.
5. Result screen with per-destination success/failure and audit reference.

## MVP scope
- Read-only list of registered destinations.
- Draft composer with local draft persistence.
- Explicit confirmation UI.
- Backend approval endpoint that calls a narrowly scoped Hub service.
- Audit event for actor, action, timestamp, and non-sensitive outcome.
Excluded: automatic scheduling, unsolicited recipients, public user discovery, bulk scraping, and silent sending.

## Monetization hypothesis
B2B monthly workspace plan, e.g. $5–$12 per workspace/month after validated demand; free single-workspace tier. This is a pricing experiment, not a forecast or commitment. Do not charge until support, legal terms, and payment compliance are ready.

## Technical architecture
- Telegram Mini App frontend (vanilla TypeScript or existing lightweight JS stack).
- Cloudflare Worker API, separate routes/module from existing webhook handlers.
- D1 tables: workspaces, workspace_members, destination_refs, drafts, approvals, dispatch_jobs, audit_events.
- Validate Telegram initData HMAC server-side; never trust client user IDs.
- Use a server-side allowlist of bot_id/destination IDs; no tokens in browser.
- Dispatch adapter should call existing bot logic only after explicit approval; idempotency key required.
- Rate limits per workspace and owner; CSRF/origin checks where applicable; redact message bodies from routine logs.

## API sketch
GET /miniapp/v1/destinations
POST /miniapp/v1/drafts
POST /miniapp/v1/approvals
GET /miniapp/v1/dispatches/{id}
All routes require validated Telegram initData and owner authorization. API does not exist yet.

## Data model
workspaces(id, owner_telegram_id, created_at)
destination_refs(id, workspace_id, bot_id, chat_id_hash, display_label, enabled)
drafts(id, workspace_id, body, created_at, updated_at)
approvals(id, draft_id, actor_id, approved_at, idempotency_key)
dispatch_jobs(id, approval_id, status, created_at, finished_at)
audit_events(id, workspace_id, actor_id, event_type, created_at, metadata_json)

## Cost, privacy, legal risk
Prototype can be built with existing Workers/D1 free-tier headroom, but usage limits and outbound Telegram API volume must be measured. Do not introduce paid resources without approval. Minimize stored message content; provide retention/deletion policy. Avoid storing unnecessary personal data; respect Telegram terms and anti-spam rules.

## Success metrics
- Draft-to-approved conversion
- Destination-preview correction rate
- Dispatch failure rate
- Duplicate dispatch rate (target zero)
- Median approval time
- User-reported clarity and trust

## Roadmap
1. UI prototype with mocked destinations (1–2 days).
2. Read-only authenticated D1 endpoint (2–3 days).
3. Draft/approval persistence and idempotency (3–5 days).
4. Controlled integration tests against test chats only (2 days).
5. Security/privacy review before any public release.

## Repository fit and verification
Existing base: `telegram-cloudflare/worker.js`, `schema.sql`, `worker.test.js`, and `package.json` (Node test script). Existing Hub is Worker + D1 with four webhook bot routes. The Mini App is a separate product surface, not a replacement for the Hub. No code, tests, or deployment changed in this concept-only package.
