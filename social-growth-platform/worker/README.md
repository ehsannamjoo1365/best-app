# Social Connect Hub API foundation

This directory is an **un-deployed foundation**, not a live backend.

## Included

- Cloudflare Worker entry point with a minimal `GET /health` route.
- Exact-origin CORS allow-list; browser requests fail closed until `ALLOWED_ORIGIN` is set.
- Initial D1 schema for tenants, users, memberships, contacts, groups, immutable consent-event records, manually/officially verified network connections, campaigns, and planned recipients.
- Tenant-scoped composite foreign keys to prevent cross-tenant contact/group/campaign references.

## Not included or enabled

- No login, token verification, API writes, contact sync, campaign execution, scheduling, social API integration, or message sending.
- The Worker deliberately returns 404 for all routes other than `/health`.
- A configured D1 binding is only a configuration signal; this scaffold does not yet read or write the database.
- No provider credentials or personal data belong in source control.

## Free-first setup (manual dashboard step required)

1. Create a D1 database named `social-connect-hub-db` in the Cloudflare dashboard.
2. Copy its database ID into `wrangler.toml`, replacing the placeholder.
3. Set `ALLOWED_ORIGIN` to the exact Pages preview/production origin (no path and no wildcard).
4. Apply the migration with Wrangler only after reviewing the target database:
   `npx wrangler d1 migrations apply social-connect-hub-db --remote`
5. Deploy only after authentication and API authorization have been implemented and reviewed.

Do not deploy this scaffold as a production messaging API. Do not enable billing, paid plans, auto-reload, or paid services as part of this setup.

## Security model to preserve in the next phase

- Authenticate every user before any tenant data access.
- Derive tenant membership from verified identity claims and database membership; never trust a client-supplied tenant ID.
- Check current consent before campaign eligibility; a withdrawal event must block future sends.
- Require explicit user authorization and provider-approved OAuth/API scopes for network connections.
- Keep provider tokens in encrypted server-side secret storage, never localStorage or Git.
- Add rate limits, idempotency keys, audit logs, retention controls, and provider-specific compliance before implementing delivery.
