# Reply Tone Clinic — Draft Review Assistant

**Status:** product concept only; not implemented. **Audience:** social-media admins and small businesses, 18+.

## Problem and value
Support replies should be clear, respectful and avoid promises the business cannot fulfill. The existing Social AI Hub is an MVP starter; real social OAuth/publishing and payments are not implemented, and AI replies require a server-side API key. This concept is a human-reviewed draft checker, not an auto-responder.

## UX and MVP
Choose scenario → paste anonymized draft → select tone → review a deterministic checklist (clarity, empathy, factual promise, sensitive data) → edit → copy. MVP uses PHP 8.x server-rendered pages and local rules; do not store raw customer messages or auto-send replies.

## Competitors
Grammarly, helpdesk macros and AI writing assistants. Persian/RTL workflow and checks for unverifiable promises are hypotheses to validate, not proven differentiation.

## Revenue hypothesis
Free daily allowance; team plan tentatively $3–6/month only after interviews and willingness-to-pay tests. No revenue is guaranteed.

## Risks and privacy
Do not paste customer personal data. Human review is mandatory. Add CSRF protection, output escaping, rate limits and retention policy before public release. Keep accessibility and RTL keyboard flow in acceptance tests.

## Success metrics
Draft review completion, time saved, repeat use, satisfaction, and zero sensitive-data retention incidents.

## Market evidence (reviewed 2026-12-07)
- Sprout Social 2026 content strategy report: https://sproutsocial.com/insights/data/2026-social-media-content-strategy-report/
- HubSpot 2026 social trends: https://blog.hubspot.com/marketing/social-media-predictions-2017?via=index
These indicate ongoing content/marketing workflow pressure, not validated demand for this exact tool. Interview 8–12 admins before implementation.


## زمان رسیدن به درآمد — فرضیه قابل آزمون
برآورد زمان تا نخستین درآمد (فرضیه): ۳ تا ۶ هفته پس از pilot محدود و آزمون قیمت؛ فروش به تیم‌ها نیازمند اثبات صرفه‌جویی زمانی و کنترل محرمانگی متن است.
