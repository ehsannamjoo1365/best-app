# Mini-app concept: Group Operations Digest
Date: 2026-12-13
Status: product specification only; not deployed and not connected to live Telegram data.

## Problem and audience
Small Telegram community owners miss routine operational signals across several groups and need a compact owner-facing daily review. Target: adult channel/group owners and small community operators (18+).

## Market evidence and competitors
Telegram mini apps have a sizable, active ecosystem: FindMini's 12 Dec 2026 pulse reports 163M monthly users across tracked Mini Apps, with Admins/Bloggers and Business/Work among categories; category estimates vary by tracking method and should not be treated as unique users. Source: https://www.findmini.app/sensor/pulse/
Adjacent competitors: Combot (group analytics/moderation), Rose (moderation bot), Telegram's native group admin tools. The concept must differentiate by being a concise, privacy-first daily action digest rather than claiming parity with mature analytics suites.

## Value proposition
A single-screen owner checklist for configured group operations: pending setup, webhook health evidence, configured destinations, and recent bot-generated operational events. It must not infer member sentiment or claim moderation actions not actually implemented.

## UX / page flow
1. Telegram Mini App launch + explicit scope notice.
2. Group selector limited to groups already authorized and configured by the owner.
3. Daily digest: configuration status, webhook health timestamp, event counts available from the backend.
4. Event detail with source/time and retention notice.
5. Settings: data retention, export/delete request, language, support.

## MVP feature boundary
- Read-only operational digest for Telegram Hub's existing four bot identities.
- D1-backed aggregation only after explicit schema/API implementation and group authorization.
- No auto-delete, banning, AI moderation, member profiling, or message-content scraping.
- Separate from Telegram Hub's bot runtime; no change to bot identities or webhook routing in this concept package.

## Monetization hypothesis
Free tier: one group and 7-day digest. Pro: proposed $4–8/month for up to 5 groups and 30-day history; pricing is a test hypothesis, not a forecast. No payment integration exists in this repository scope; validate willingness to pay before implementation.

## Technical architecture
- Telegram Mini App frontend: standalone static HTML/JS served separately from the Hub Worker.
- Backend: add explicit authenticated read-only endpoints to Worker only after validating Telegram initData server-side.
- Storage: D1 tables for group ownership, daily aggregates, and audit timestamps; avoid storing raw message content.
- Security: validate initData signature and auth_date; enforce owner/group authorization on every request; rate-limit; never trust client-supplied Telegram user/group IDs; HTTPS only.

## Data model / API proposal
Tables: `miniapp_group_access(owner_telegram_id, chat_id, granted_at, revoked_at)`; `daily_group_digest(chat_id, digest_date, welcome_events, command_events, webhook_errors, generated_at)`; `audit_log(id, actor_id, action, created_at)`.
Endpoints: `GET /miniapp/v1/groups`, `GET /miniapp/v1/digest?chat_id=&date=`, `POST /miniapp/v1/access/revoke`. All endpoints require validated Telegram initData; return aggregates only.

## Roadmap
1. Threat model + privacy review.
2. D1 migration and authorization tests.
3. Read-only API + fixture-based tests.
4. Minimal responsive Mini App and accessibility checks.
5. Closed pilot with test groups; measure repeat weekly use.
6. Consider paid tier only after legal, tax, payment and consumer terms are reviewed.

## Cost, legal and privacy
Potentially low incremental cost on existing Workers/D1 free quotas, but Cron and read/write limits must be measured. No paid plan or upgrade without owner approval. Adult operator audience only; collect no member profile or raw messages. Publish retention policy and deletion mechanism. Risks: Telegram initData validation errors, cross-group data leakage, D1 quota exhaustion, and false-positive health status.

## Success metrics
Owner activation rate, digest open rate, weekly retained owners, time-to-detect configuration errors, false status rate, and support incidents. Revenue is not guaranteed.

## Build/deployment constraints
No code is added in this concept package. Existing README describes Cloudflare Workers + D1 and an automated deploy workflow; production deployment is expressly out of scope. Test strategy: auth signature unit tests, group-scope authorization tests, API schema tests, D1 migration tests, and accessibility checks before pilot.
