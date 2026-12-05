# Mini-app concept: Content Angle Lab
Date: 2026-12-05
Status: design package only; no external social integrations.

## Problem and audience
Solo creators and small business owners often have a topic but struggle to turn it into distinct post angles. This tool converts one brief into a structured manual planning worksheet: audience, pain point, proof, hook, and CTA. Audience: creators and small teams, 18+.

## Market evidence and competitors
- EMARKETER's 2026 creator-economy report estimates creators will earn over $21B in 2026 and notes increasing competition and measurement challenges: https://www.emarketer.com/content/creator-economy-2026/
- HubSpot's 2026 social trends report notes short-form video and content differentiation remain important: https://blog.hubspot.com/marketing/social-media-predictions-2017
- Competitors/adjacent products: Notion templates, Metricool, Buffer, Later, and native platform planners. Opportunity is a simple Persian-first planning worksheet, not automated publishing.

## Value proposition
A guided brief that helps a creator develop 3–5 genuinely different content angles and keep drafts organized locally. No claim of increased reach or engagement.

## Audience and age
18+ for initial version; no child profiling or sensitive-trait targeting.

## UX flow
1. Choose campaign goal (educate, explain, invite, compare).
2. Enter topic and intended audience in plain language.
3. Fill evidence/proof and key constraint.
4. Review angle cards with hook, outline, and CTA.
5. Save/export a local planning sheet.

## MVP
- Manual brief form
- 3 reusable angle templates (how-to, myth-vs-fact, case/problem)
- Draft cards and status labels
- Browser-local save/export JSON/Markdown
- Accessibility: labels, keyboard support, contrast, RTL
Excluded: AI generation, network connection, scheduled publishing, analytics, and multi-user sync.

## Monetization hypothesis
Free personal use; optional one-time paid template pack ($4–$9) or team workspace subscription ($3–$6/user/month) only after demand validation. No payment in MVP.

## Technical architecture
Fit current single-file frontend: extend `social-growth-platform/index.html` with isolated JS module or static assets; localStorage only, no backend. Versioned JSON schema and safe text rendering (textContent, not innerHTML). Import/export must validate shape and size.

## Database/API
None for MVP. Local schema: {version, projects:[{id,title,goal,audience,topic,proof,angles:[{type,hook,outline,cta}],status,updatedAt}]}.
If later synced: authenticated API, per-user ownership, deletion/export, encryption in transit and at rest.

## Cost, risks, success
No hosting cost beyond existing static delivery. Risks: accidental data loss in browser, vague output, misleading growth promises. Provide export backup and clear local-only notice. Metrics: brief completion, saved angle count, return usage, export rate, and template usefulness rating.

## Roadmap
1. UI wireframe and schema (1 day).
2. Local draft workflow (2 days).
3. Export/import and validation (1 day).
4. Accessibility and browser tests (1 day).

## Repo fit
Existing project is a single-page frontend; README states drafts persist in localStorage and no AI backend, OAuth, scheduled publishing, live analytics, or multi-user DB exists. No backend/API is proposed for the first release. Prior mini-app archive path was absent when checked.
