# Market research addendum — 2026-12-01
## Editorial Approval Desk

### Demand signals
Sprout Social's Q4 2025 survey reported 73% of social users were likely to contact brands through social during the holiday season and 69% were comfortable with companies using AI to help deliver faster service. This supports the need for human-reviewed response workflows, but it is not proof that small teams will pay for this specific approval queue.

### Competition
Sprout Social offers social inbox, collaboration, approval and customer-care capabilities; its published Standard plan is $199 per seat/month on annual billing. Buffer and Hootsuite also provide content workflow features. The proposed differentiator is a lightweight Persian-first internal approval history without social network permissions or publishing.

### Monetization and feasibility
The €8–€15/workspace/month hypothesis is not a live price. Validate with 5–10 agencies or in-house teams. A PHP/MySQL MVP is estimated at 5–8 developer days plus security hardening; use existing AtWebPages resources only after checking actual PHP/MySQL limits. No paid AI API is required for the approval workflow.

### Risks and age
18+ professional audience. Drafts can contain confidential client information. Enforce server-side workspace scoping, CSRF protection, session security, prepared SQL, role checks, retention and deletion. The current static demo has no authentication or database and must not be used for real client content. Publishing, OAuth, analytics and billing remain unimplemented.

### Sources
- Sprout Social Q4 2025 Pulse Survey: https://media.sproutsocial.com/uploads/2025/11/Sprout-Social-Q4-2025-Pulse-Survey.pdf
- Sprout Social pricing: https://sproutsocial.com/pricing/
- Sprout Social feature overview: https://sproutsocial.com/features/

**Confidence:** medium for the need for brand-response workflows; low-to-medium for small-team paid demand.
