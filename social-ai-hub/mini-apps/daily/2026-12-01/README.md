# Editorial Approval Desk
**Project:** Social AI Hub | **Date:** 2026-12-01 | **Status:** Proposal only; not implemented in the PHP/MySQL MVP.

## Problem / audience / age
Small agencies and in-house teams need a clear handoff from author to reviewer to approval. The parent project is PHP 8.x, MySQL and PWA-oriented RTL; it is not a production SaaS. Audience: professional teams, 18+.

## Market / competitors
Buffer's 2026 comparison lists calendars and approval workflows: https://buffer.com/resources/social-media-scheduling-tools/ . Hootsuite compares approval-centric products such as Planable and Loomly: https://blog.hootsuite.com/content-calendar-tools/ . Strong competition exists; differentiation hypothesis: Persian-first lightweight approvals without social-network permissions.

## UX flow
Create content card → submit for review → reviewer comments and approves or requests changes → author revises → final state and timestamp recorded → export review summary. Publishing stays manual.

## MVP
Draft queue; owner/author/reviewer roles; append-only review events; timestamps; private drafts. No direct publishing, social OAuth, scheduling, analytics, payments or AI claims.

## Architecture / data / API
PHP 8.x + MySQL. Proposed tables:
- workspaces(id, name)
- members(id, workspace_id, user_id, role)
- content_cards(id, workspace_id, title, body, channel_label, status, owner_id, created_at, updated_at)
- review_events(id, card_id, actor_id, action, comment, created_at)
Proposed endpoints: POST /api/content-cards; GET /api/content-cards?status=; POST /api/content-cards/{id}/submit; POST /api/content-cards/{id}/review. These do not exist yet. Require authenticated sessions, CSRF, workspace scoping, prepared SQL and server-side role checks. Review history append-only. Check actual AtWebPages PHP/MySQL limits before coding.

## Revenue hypothesis
Free single workspace; €8–€15/month per workspace for multi-reviewer history and export after account security and payment compliance. No billing exists now.

## Cost / risk / timeline
5–8 developer days plus hardening. Use existing PHP/MySQL hosting if limits permit; no paid AI API. Risks: cross-workspace leakage, weak sessions, private client content retention. Revenue estimate 8–12 weeks after beta; not guaranteed.

## Privacy / accessibility / metrics
Private by default; minimum account data; export/delete controls; no secrets in logs. RTL, keyboard, contrast and semantic statuses. Metrics: approval time, revision cycles, overdue reviews, active teams and paid intent.

## Sources
- https://buffer.com/resources/social-media-scheduling-tools/
- https://blog.hootsuite.com/content-calendar-tools/
- Parent docs: social-ai-hub/README.md and DEPLOY-ATWEBPAGES.md.

## Acceptance
Private drafts move through submit / request-changes / approve with server-side authorization and immutable event history. No social publishing endpoint is added.
