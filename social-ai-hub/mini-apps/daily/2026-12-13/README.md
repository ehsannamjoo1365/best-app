# Mini-app concept: Brand Voice & Approval Desk
Date: 2026-12-13
Status: product specification; not deployed. Designed as a narrow module inside the PHP/MySQL MVP.

## Problem / audience / age
Small agencies and SMB marketing teams need consistent brand wording and a lightweight review trail before content is used. Audience: business users and marketing professionals, 18+.

## Market evidence
Mastercard research published 19 Nov 2026 reports nearly three-quarters of surveyed SMBs create content and 40% are content-powered: https://www.mastercard.com/global/en/news-and-trends/stories/2026/creator-economy-small-business-financial-tools.html
EMARKETER's 12 Mar 2026 creator-economy report estimates micro/nano creators will claim 45.5% of influencer-marketing spend in 2026, increasing the need for consistent briefs across collaborations: https://www.emarketer.com/content/creator-economy-2026
Competitors: Frontify (brand governance), Notion approval templates, Canva Brand Kit, Planable (content approval). Differentiation: a compact Persian-first voice guide and sign-off trail for smaller teams.

## Value proposition
Store a short brand voice card (tone, approved terms, forbidden claims) and attach it to draft reviews. The MVP should flag missing required fields; it must not claim legal compliance or factual verification.

## UX / pages
1. Create brand profile.
2. Define tone sliders and approved/avoid phrase lists.
3. Add content draft.
4. Reviewer checklist: claim source, CTA, accessibility, brand terms.
5. Approve/revise with timestamp and exportable history.

## MVP
- Brand voice profiles (manual).
- Draft linked to profile.
- Deterministic checklist and status history.
- Role-aware reviewer workflow only after authentication/authorization are tested.
- AI rewrite is optional future work; requires configured server-side AI key and human review.
- No social OAuth, auto-publishing, payment or live performance analytics.

## Architecture
PHP 8.x + MySQL as existing Social AI Hub stack. New isolated module with server-side validation, PDO prepared statements, CSRF protection, session authorization and audit trail. Reuse existing app bootstrap only after code-level review; no schema assumptions until migrations are inspected.

## Database/API proposal
Tables: `brand_profiles(id, owner_id, name, tone, approved_terms_json, avoid_terms_json, created_at)`; `draft_reviews(id, profile_id, owner_id, title, body, status, created_at, updated_at)`; `review_events(id, review_id, actor_id, action, note, created_at)`.
Endpoints/pages: `/brand-voice`, `/drafts/new`, `/drafts/{id}/review`, `POST /api/reviews/{id}/decision`. Enforce ownership and role checks; sanitize output; store minimal personal data.

## Monetization hypothesis
Single-user free tier; proposed $8–15/month per workspace after payments, invoicing, privacy controls and tax requirements are implemented. This repository currently has no subscription/payment system; no payment claims.

## Roadmap
1. Inspect existing PHP routing/auth/schema before coding.
2. Implement migrations and prepared-statement repository layer.
3. Build profile and draft CRUD.
4. Add reviewer event log and permission tests.
5. Add accessibility/security checks and pilot with small agencies.
6. Validate willingness to pay before integrating payments.

## Costs / risks
Low incremental infrastructure cost if existing PHP/MySQL host is sufficient; AI API usage can create variable cost, so disable by default. Risks: client confidential content, access-control flaws, inaccurate brand claims, and shared-hosting limits. Provide deletion/export and retention controls.

## Metrics
Active workspaces, drafts reviewed per week, review cycle time, revision rate, returning teams, permission errors, and deletion request completion.
