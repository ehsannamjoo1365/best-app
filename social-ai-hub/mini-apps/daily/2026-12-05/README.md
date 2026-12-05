# Mini-app concept: Brand Voice Brief Builder
Date: 2026-12-05
Status: design package only; no AI execution claimed.

## Problem and audience
Small teams struggle to keep tone and terminology consistent across social copy. This guided tool creates a reusable brand voice brief from human-selected attributes and approved examples. Audience: adult freelancers, creators, and small businesses (18+).

## Market evidence and competitors
- EMARKETER's 2026 report describes growing creator revenue but increased competition and measurement challenges: https://www.emarketer.com/content/creator-economy-2026/
- HubSpot's 2026 marketing research reports broad use of AI in marketing workflows, while differentiation remains important: https://blog.hubspot.com/marketing/hubspot-blog-marketing-industry-trends-report
- Alternatives: Jasper brand voice, Canva brand kits, Notion brand guides, and manual style guides. This proposal focuses on Persian-first structured guidance, not AI-generated copy as a guaranteed feature.

## Value proposition
A compact, editable reference containing tone sliders, preferred vocabulary, forbidden claims, audience, sample phrases, and review checklist.

## UX flow
1. Select business category and audience (avoid sensitive categories).
2. Choose tone traits.
3. Add approved phrases and words to avoid.
4. Review generated structured brief (template-driven, not AI).
5. Export Markdown/PDF-ready HTML and revise later.

## MVP and age
18+; no child profiling. Manual/template-driven flow; optional AI adapter can be considered only after server-side key configuration and safety review. No automatic social publishing.

## Monetization hypothesis
Free single brand profile; proposed $5–$12/month for multiple profiles and team approval history after validation. No payment is implemented in the parent MVP.

## Technical architecture
- PHP 8 + MySQL, matching parent Social AI Hub stack.
- New isolated module under `social-ai-hub/app/brand-voice/`.
- Reuse existing authentication only after reviewing its security and session controls; otherwise keep prototype local.
- Server-side input validation, output escaping, CSRF protection, authorization checks.
- Tables: brand_profiles, voice_traits, approved_terms, forbidden_terms, sample_phrases, revisions.
- No API call required in v1; optional AI service must use server-side secret and strict data minimization.

## API sketch
GET/POST /api/brand-voice/profiles
GET/PATCH/DELETE /api/brand-voice/profiles/{id}
POST /api/brand-voice/profiles/{id}/export
Not present in repository yet.

## Privacy, cost and risks
Store only business copy and user-provided examples; warn against entering customer personal data or confidential strategy. Free-tier shared hosting may constrain PDF generation and background jobs; prefer HTML/Markdown export. Risks: unauthorized access, XSS from user text, misleading claims, and unsupported AI configuration.

## Success metrics
Profile completion, export rate, revision frequency, team reuse, and user-rated consistency.

## Roadmap
1. Review auth/session and schema (1 day).
2. Template-driven profile UI (2 days).
3. CRUD + validation + escaping (3 days).
4. Export and access-control tests (2 days).
5. Security review before external users.

## Repo fit
Parent project is PHP 8/MySQL/PWA targeting AtWebPages shared hosting. README explicitly states it is an MVP starter; AI replies require a valid server-side key; social OAuth, real publishing/scheduling, payments, and subscriptions are not implemented. This concept is deliberately template-driven and does not assume an active AI backend. Previous mini-apps folder was absent when checked.
