# Social AI Hub

Unified social media management platform.

## Technology
- PHP 8.x (the source uses PHP 8 features)
- MySQL
- Progressive Web App (PWA)
- Responsive RTL interface

## Deployment
Target hosting: AtWebPages shared hosting.

**Deployment instructions:** see [DEPLOY-ATWEBPAGES.md](DEPLOY-ATWEBPAGES.md). For `bestapplicationes.atwebpages.com`, the expected domain directory on Biz.nf is `/bestapplicationes.atwebpages.com`; place the *contents* of this directory here so `index.php` is directly in the domain root. Confirm the exact document root in the hosting panel before upload.

## Required server configuration
- Database variables: `SAH_DB_HOST`, `SAH_DB_NAME`, `SAH_DB_USER`, `SAH_DB_PASS`
- AI API key: `SAH_AI_API_KEY` (optional URL/model overrides: `SAH_AI_API_URL`, `SAH_AI_MODEL`)
- PHP extensions: `pdo_mysql` and `curl`
- HTTPS and working `.htaccess` / rewrite support

Never commit database passwords or API keys to GitHub.

## Project status and limitations
This is an MVP starter, not a production-ready SaaS:
- Social network OAuth connections and real publishing/scheduling are not implemented.
- Payments, subscriptions, invoicing, and revenue tracking are not implemented.
- AI replies require a valid server-side API key.
- Email verification, password reset, robust rate limiting, backups, and an independent security audit remain necessary.
- PWA installation is browser-based; this repository does not include a native Android/iOS application.

The existing repository files outside `social-ai-hub/` are preserved.

## Service preview page

The MVP status and current exclusions are described in [`../service-sales/service.html?id=social-ai-hub-review`](../service-sales/service.html?id=social-ai-hub-review). This page is for technical review only; the project is not advertised as a production-ready social SaaS.
