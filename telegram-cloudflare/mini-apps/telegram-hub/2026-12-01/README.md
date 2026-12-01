# Telegram Hub Setup & Health Desk
**Project:** Telegram Hub (Cloudflare Workers + D1) | **Date:** 2026-12-01 | **Status:** Specification only.

## Problem / audience
Solo admins and small community operators need a safe checklist for four bot deployments, webhook routes, D1 binding and scheduled tasks. Adults 18+. This is an operator utility, separate from the end-user Telegram Mini App.

## Market and competitors
The parent README documents four bots behind a Worker, webhook routes, D1, health endpoint, tests and deployment workflow. Combot markets analytics, moderation, automations and anti-spam, reporting 480,000+ groups: https://combot.org/ . Telegram bot platform: https://core.telegram.org/bots/features . Competitor breadth is high; differentiation is a focused deployment-readiness desk for this specific Worker/D1 architecture.

## UX
1. Select bot: Robert / Group / Robot02 / Market.
2. Review configuration checklist and required secret names only (never values).
3. Optional read-only health check if worker.js confirms the endpoint contract.
4. Show timestamp and safe remediation links.
5. Export a redacted diagnostic report.

## MVP features
Static checklist, environment-name validation, optional read-only health check. No secret viewer, no arbitrary command execution, no webhook mutation, no deploy trigger, no raw D1 browser. A health response does not prove message delivery or cron correctness.

## Architecture / data / API
Static HTML/CSS/JS first; no persistent user data or API in first iteration. Future integration may call GET /health only after verifying worker.js and tests. If private status is later required, add an authenticated allowlisted Worker route; never expose D1 or secret values. No existing health contract is assumed beyond the parent README.

## Revenue hypothesis
Free checklist; later $3–$7/month per workspace for multi-environment history and team checklists. Validate with 8–12 operators. No billing exists.

## Cost / risk / timing
2–4 days for prototype; 1–2 weeks for secure private status. Risks: false green status, leaking identifiers, abusive health requests. Revenue hypothesis 6–10 weeks after validation; not guaranteed.

## Privacy / accessibility / metrics
No message data or token values. Keyboard, contrast, semantic status, RTL/LTR. Metrics: checklist completion, diagnosis time, false-positive rate, weekly active operators and paid intent.

## Sources / repo evidence
- https://combot.org/
- https://core.telegram.org/bots/features
- Parent evidence: telegram-cloudflare/README.md, worker.js, schema.sql, worker.test.js.

## Acceptance
Can be used without tokens; no secret values are shown; any health integration is read-only and tested.
