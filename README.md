# Best App — Multi-Project Workspace

This repository is a collection of independent web and automation prototypes maintained by `ehsannamjoo1365`. It is not yet a single integrated application: each project directory has its own scope, implementation status, and deployment requirements.

## Repository structure

| Path | Purpose | Current documented status |
|---|---|---|
| [`social-ai-hub/`](./social-ai-hub/) | Social media management platform | PHP 8.4, MySQL 8, PWA-oriented responsive RTL project; deployment target is AtWebPages. Verify the actual hosting environment and run deployment tests before production use. |
| [`social-growth-platform/`](./social-growth-platform/) | Social content planning and growth dashboard | MVP frontend: Persian RTL dashboard, draft creation and local browser persistence. AI backend, social OAuth/integrations, scheduled publishing, live analytics, monetization, server database and multi-user accounts are not implemented. |
| [`affiliate-commerce/`](./affiliate-commerce/) | Online storefront and affiliate workflow prototype | Sample catalog and local referral-link prototype. Products/prices are illustrative; real inventory, checkout, payment, attribution, commissions and payouts are not implemented. |
| [`telegram-cloudflare/`](./telegram-cloudflare/) | Telegram bot on Cloudflare Workers | Contains Worker source, tests, schema and Wrangler configuration. Review its README and environment configuration before deployment. |
| [`telegram-market-bot/`](./telegram-market-bot/) | Telegram market bot | Python application with requirements, Dockerfile, example environment file and tests. Configure secrets outside source control and run tests before deployment. |
| [`index.html`](./index.html) | Repository-root demo page | The current page title identifies it as “AIVerse Wallet”; do not treat it as a production wallet or assume it represents the whole repository. |

## Getting started

1. Open the directory for the project you intend to work on.
2. Read that directory's README and inspect its dependency/configuration files.
3. Install only the dependencies documented for that project.
4. Configure credentials through environment variables or the hosting provider's secret manager. Never commit real tokens, passwords, private keys, seed phrases or API secrets.
5. Run the project's available tests and verify its deployment target before exposing it publicly.

There is currently no single root-level install or run command that applies to every project. Follow the instructions in each project directory.

## Security and production readiness

- Treat these directories as separate projects, not as one integrated production platform.
- Do not use prototype balances, sample product data, local referral links or placeholder AI responses as real financial, commerce or analytics records.
- The social-growth prototype documents localStorage persistence; browser-local drafts are not encrypted or synchronized.
- Do not put Telegram bot tokens, API credentials, database passwords, wallet private keys or recovery phrases in Git.
- Before production deployment, review authentication, authorization, input validation, rate limiting, logging, backups, dependency updates and HTTPS configuration.
- No production deployment, external account integration, payment processing or live blockchain transaction capability is claimed by this README.

## Project status

This README describes only the repository structure and capabilities documented in the project files. A listed directory does not imply that its application is complete, deployed, independently security-audited or operational in production. Update each project's own README when its implementation status changes.

## Maintainer

GitHub: [@ehsannamjoo1365](https://github.com/ehsannamjoo1365)

## Service sales templates

A bilingual Persian RTL / English LTR static service catalogue and reusable detail-page template is available in [`service-sales/`](./service-sales/). It describes repository-backed capabilities and explicitly labels pilots and prototypes; it is not a payment system or a production deployment.
