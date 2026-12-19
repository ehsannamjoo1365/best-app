# Production API contract (implementation required)

All endpoints below are served by the Telegram Cloudflare Worker under the `/mini-app/api/adult/` prefix.

## POST /mini-app/api/adult/access
Request JSON fields: initData (Telegram.WebApp.initData) and ageConfirmed (boolean).
- Verify Telegram initData signature using the adult mini-app bot token on the server and enforce auth_date freshness.
- Derive Telegram user id only from verified initData.
- Derive country from trusted Cloudflare request metadata, not client JSON or query parameters.
- Return HTTP 451 for blocked country codes including IR; deny unknown/unreviewed jurisdictions by default.
- Require jurisdiction-appropriate age assurance. Do not treat ageConfirmed as proof.
- Success response: allowed=true, rating=18+, vip=false.
- Never return private age-assurance evidence or payment secrets.

## GET /mini-app/api/adult/episodes
- Require a valid Telegram session and approved country + age status.
- Return published episode metadata only. Never return private storage keys or signed video URLs in the catalog response.

## POST /mini-app/api/adult/playback
- Recheck country and age eligibility on every request.
- Episode 1 may be free; episodes 2 and 3 require an active, unexpired server-side VIP entitlement.
- Return a short-lived signed streaming URL only after authorization.
- Return 403 for missing VIP entitlement.

## POST /mini-app/api/adult/payment/webhook
- Verify provider signature and idempotency before changing entitlements.
- Accept only a payment provider whose terms explicitly permit this content category and relevant countries.
- Never accept client claims that payment succeeded.

## Publishing
Only admin-authorized reviewed assets can transition from reviewed to published. Enforce geo/age policy before distribution.

## Release gate
The routes above are a target contract, not implemented endpoints. Until server-side age assurance, jurisdiction eligibility, Telegram authentication, payment entitlement and signed playback are implemented and tested, production access must remain unavailable.
