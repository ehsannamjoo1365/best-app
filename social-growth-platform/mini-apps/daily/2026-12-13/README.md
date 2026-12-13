# Mini-app concept: Content Brief Clinic
Date: 2026-12-13
Status: specification for a low-cost extension; not deployed and not connected to social platforms.

## Problem / audience
Solo creators and small-business social managers need a repeatable way to turn a rough idea into a usable brief before writing. Adults 18+; suitable for freelancers, local shops and small creator teams.

## Market evidence and competitors
Mastercard's 19 Nov 2026 research says nearly three-quarters of surveyed SMBs create content as part of running the business, and 40% are content-powered businesses: https://www.mastercard.com/global/en/news-and-trends/stories/2026/creator-economy-small-business-financial-tools.html
Fiverr's 2026 Business Trends Index reports rising marketplace demand for YouTube-related services, Instagram content and Reels editing: https://www.fiverr.com/resources/guides/reports/business-trends-index-june-2026
Competitors/substitutes: Notion templates, Canva content planner, Metricool planning, generic AI prompt tools. Differentiation: guided brief quality checks, not automated publishing or analytics.

## Value proposition
A short guided interview creates a structured brief with audience, objective, hook, format, proof, CTA, and accessibility checklist. It fits the current draft-first frontend.

## UX flow
1. Choose campaign goal.
2. Select audience and platform format.
3. Enter offer, proof and constraints.
4. Review hook, outline, CTA and alt-text checklist.
5. Save/export the brief locally.

## MVP features
- Form-based brief builder.
- Draft preview and edit.
- Local browser persistence (matching existing app boundary).
- Readability, CTA-presence and accessibility checklist.
- Export as Markdown/JSON.
- No OAuth, scheduled publishing, live analytics, engagement automation or AI backend claims.

## Monetization hypothesis
Free 3 briefs/month; proposed $5–9/month for unlimited templates and export bundles after validating willingness to pay. Payments are not implemented.

## Technical architecture
Vanilla JS/HTML/CSS module within existing frontend. Use localStorage only for initial MVP; add optional encrypted account sync only after threat model and consent. Avoid storing client/customer personal data. Provide keyboard navigation, labels, contrast and reduced-motion support.

## Data/API design
No backend required for initial MVP. Draft schema: `id, title, objective, audience, platform_format, hook, proof_points, outline, cta, alt_text, updated_at`. If later synced, API: `POST /api/briefs`, `GET /api/briefs`, `DELETE /api/briefs/:id` with user auth and ownership checks.

## Roadmap
1. Build guided form and deterministic validators.
2. Add save/load and Markdown export.
3. Add sample templates for 3 verticals.
4. Run usability test with 8–12 adult creators.
5. Measure repeat use; only then consider AI assistance.

## Cost / risk
Low build cost; browser-only storage avoids backend expense. Risks: users may store confidential client briefs locally, localStorage is not encrypted or synced, and AI-generated claims can be misleading if introduced later. Add privacy notice and export/delete controls.

## Success metrics
Brief completion rate, median completion time, export rate, repeat weekly usage, checklist issue rate, and user-reported usefulness. No revenue guarantee.
