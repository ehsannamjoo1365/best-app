# Telegram Skill Sprint
**Project:** Telegram Mini App (independent from Telegram Hub) | **Date:** 2026-12-01 | **Status:** Proposal only; no Web App implemented.

## Problem / audience / age
A 3–5 minute daily micro-learning challenge: one concise lesson, three questions and a progress recap. Adults and older teens 16+; no child-directed features in MVP.

## Market evidence and competitors
Telegram's official Bot Features page reports over 500 million of 950 million users interact with Mini Apps monthly: https://core.telegram.org/bots/features . Telegram FAQ describes Mini Apps and Stars: https://telegram.org/faq . Developer documentation: https://core.telegram.org/bots/webapps . Stars documentation: https://core.telegram.org/api/stars . Competitor categories: Duolingo-style streak learning, Quizlet flashcards and learning bots. Platform scale is not a forecast of product demand.

## Value proposition / UX
“One practical skill, one short practice, every day inside Telegram.”
Open via bot profile/deep link; explain data use; select track; read lesson; answer three questions; see feedback and streak; optionally share a card without revealing scores by default.

## MVP
Telegram Web App shell; server-side validation of Telegram initData; D1 tables for minimal user ID, tracks, lessons, questions, attempts and streak summaries; daily challenge selection; idempotent quiz submission; account deletion. No payment, public leaderboard, AI tutor, direct messages or sensitive profile fields.

## Technical architecture
Frontend: vanilla JS/TS responsive RTL. Backend: separate Worker routes; do not alter existing bot webhook paths until tests pass. D1 migrations with prepared statements, schema validation, rate limits and retention rules. API proposal:
- POST /miniapp/session validates initData server-side and issues short-lived session.
- GET /miniapp/challenge/today returns published lesson/questions.
- POST /miniapp/attempts validates session and idempotently records answers.
- DELETE /miniapp/account deletes progress.
Never trust client-supplied user IDs; never log initData or bot tokens.

## Revenue hypothesis
Free daily track; optional 50–150 Telegram Stars/month premium tracks only after regional availability, policy, refunds and server-side entitlement checks are implemented. Stars is a platform capability, not a feature currently present in this repository.

## Cost / risks / timing
5–8 days prototype; 2–3 weeks hardening. Risks: initData validation, enumeration, copyrighted lesson content, unhealthy streak pressure, regional Stars limits. Revenue estimate 6–12 weeks after beta and verified payment integration; not guaranteed.

## Privacy / accessibility / metrics
Collect no phone, contacts, location or message history. Default 16+; review local age rules before expanding. Child targeting requires separate privacy and guardian-consent review. Reduced motion, keyboard navigation, large text and no shame-based streak loss. Metrics: completion, day-7 retention, quiz improvement, sharing, complaints and paid conversion.

## Sources
- https://core.telegram.org/bots/webapps
- https://core.telegram.org/bots/features
- https://telegram.org/faq
- https://core.telegram.org/api/stars

## Acceptance
Invalid initData is rejected; attempts are idempotent; deletion works; no payment is advertised before implementation.
