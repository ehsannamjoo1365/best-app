# Hook & CTA Draft Lab
**Project:** Social Growth Hub | **Date:** 2026-12-01 | **Status:** Proposal only; compatible with current frontend-only MVP.

## Problem / audience / age
Creators, freelancers and small businesses (18+) often have an idea but struggle to shape it into a clear hook and one call to action. Tool creates editable draft variants and compares clarity.

## Market / competitors
Buffer's 2026 comparison includes content calendars and approvals: https://buffer.com/resources/social-media-scheduling-tools/ . Hootsuite's 2026 overview compares tools such as Buffer, Later and Planable: https://blog.hootsuite.com/content-calendar-tools/ . This is a competitive category. Differentiation: Persian-first lightweight drafting that works locally and does not claim to publish or measure results.

## UX flow
Enter idea and audience → choose tone and format → generate 3 rule-based hook templates → edit text and CTA → compare using transparent checklist → save locally or copy.

## MVP
Local draft editing, Persian templates, hook/CTA checklist, character count with versioned manual limits, copy/export. No OAuth, scheduled publishing, live analytics, auto-engagement, AI generation or follower promises.

## Architecture / data
Vanilla frontend module; localStorage with a clear “stored on this device” notice and clear-all. No API/database in MVP. Future server tables: workspaces, drafts, variants, reviews; authenticated API only after privacy design. Static deployment remains compatible with current frontend.

## Revenue hypothesis
Free basic templates; $4–$8/month per workspace for premium templates and export formats after validation. Pricing is a hypothesis, not a live offer.

## Cost / risk / timing
2–4 developer days; near-zero recurring cost for static templates. Risks: platform limits change; generic copy; misleading claims. Add human-review requirement. Revenue hypothesis 4–8 weeks after 15–20 creator interviews; not guaranteed.

## Privacy / accessibility / metrics
No account or external data collection. Keyboard/screen-reader labels, high contrast, RTL and reduced motion. Metrics: idea-to-draft time, variants compared, copy rate, weekly reuse and paid intent.

## Sources
- https://buffer.com/resources/social-media-scheduling-tools/
- https://blog.hootsuite.com/content-calendar-tools/
- Parent boundary: social-growth-platform/README.md.

## Acceptance
Create/edit/compare/copy works locally; no external API calls or claim of social publishing.
