# Reusable service-page variants

Use the shared catalogue/detail shell, then tune the offer sections to the service type.

## 1. Setup / implementation service
Use for bot installation, website setup, integration work and configuration.
- Show a one-time setup price only as an approved fixed amount or an explicitly marked proposal.
- List prerequisites, access required from the customer, acceptance tests and handover.
- Separate recurring support from the one-time setup price.
- Never promise deployment before credentials, permissions and tests are confirmed.

## 2. Managed recurring service
Use only after monitoring, support process, billing and service capacity exist.
- Show billing period, renewal/cancellation terms, support hours, usage limits and service-level boundaries.
- Keep the payment integration disabled until it is implemented and tested.
- Do not label a manual process as automated subscription billing.

## 3. Software / MVP preview
Use when a working prototype exists but is not production-ready.
- Show an explicit prototype/MVP status.
- List what can be demonstrated and what is not implemented.
- Prefer a demo/technical assessment request over a checkout button.
- Never sell mock integrations as live integrations.

## 4. Digital product / commerce
Use only when inventory, checkout, orders, payments, attribution, refunds and seller fulfilment are actually implemented.
- Until then, label the item as a prototype and do not accept orders or commissions.

## Required content contract

Each service entry must contain a title, plain-language description, status label, included scope, exclusions, readiness caveat, source link and price state. Remove sections that lack evidence rather than filling them with invented metrics, testimonials or benefits.


## Ready-to-copy service-type starters

The following files are reusable authoring templates, not active catalogue offers. Copy a template, replace every placeholder, verify each statement against the relevant project, and only then add a reviewed record to `data/services.json`.

- `service-record.template.json`: bilingual catalogue record starter with status, scope, exclusions, readiness and source fields.
- `website-service.template.md`: landing pages, company websites, catalogues and store builds.
- `mobile-app.template.md`: web, PWA, Android and iOS app scopes.
- `automation-integration.template.md`: bots, workflow automation, API and webhook integrations.
- `design-content.template.md`: graphics, brand assets, social content and creative production.
- `maintenance-support.template.md`: recurring technical support and maintenance.

Keep these additional rules:
- A template is not proof that the service exists or is ready to sell.
- Set new catalogue records to `hold` until implementation and readiness evidence are reviewed.
- Separate setup fees, recurring fees, third-party costs and customer-owned infrastructure.
- Do not request or store API tokens, passwords, private keys or seed phrases in the catalogue.
- Never invent testimonials, delivery dates, customer logos, metrics or uptime claims.
