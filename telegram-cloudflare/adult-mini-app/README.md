# After Hours — Telegram Mini App (18+)

An isolated adult-fiction mini-app module inside the existing Telegram Cloudflare project. It does not alter the four existing Telegram bots or the root app.

## Included
- English-language 18+ landing/catalog screen and visible age badge.
- Age self-attestation gate (a UX prompt, not legal age verification).
- Daily connected trilogy layout: episode 1 free; episodes 2 and 3 VIP.
- Mature-romance editorial framing; stories may address consensual adult sexual relationships, intimacy, commitment and consequences, while keeping sexual activity non-graphic and off-screen.
- Explicit preview labels for features that are not connected.

## Current status
This is a front-end preview, not a production adult-content service. The access endpoint, verified Telegram initData validation, robust age assurance, country eligibility, VIP billing/entitlement, video storage/streaming, content moderation and publishing pipeline are not implemented. The UI intentionally does not unlock VIP or claim legal age verification.

## Production integration
1. Serve this directory from an HTTPS origin configured as the Telegram Web App URL.
2. Implement POST /api/adult/access. Validate Telegram Web App initData HMAC and freshness; never trust a client-supplied user id or age checkbox.
3. Enforce jurisdiction allow/deny rules server-side using trusted edge geolocation. Deny IR (Iran) and any jurisdiction where the operator has not established legal permission. A location code is not a substitute for legal review.
4. Implement age assurance appropriate to each jurisdiction. A checkbox alone is insufficient wherever stronger age verification is required.
5. Apply schema-adult.sql to D1 only after reviewing the deployment plan. Store age status, country decision, content metadata and entitlements with minimal personal data.
6. Implement VIP checkout through a provider permitted for this content category and target countries. Verify payment webhooks server-side.
7. Store videos in an authorized object store/CDN. Use signed, short-lived playback URLs and check access tier on every playback request.
8. Add admin review, copyright/licensing records, takedown process, audit logs, abuse reporting and moderation.
9. Publish only after legal, age-assurance, payment-provider and Telegram policy checks are complete.

## Worker asset packaging
The same static UI is mirrored to `telegram-cloudflare/mini-apps/telegram-mini-app/public/after-hours/` so the existing Worker asset binding can serve it at `/mini-app/after-hours/` without changing the existing bots or replacing the Worker asset root. The current Worker does not yet implement `/mini-app/api/adult/access`; production access therefore remains fail-closed and the page will not open its catalogue on the live Worker until that endpoint is implemented.

## Local preview
Open index.html in a browser. The preview has sample story data and non-functional video/VIP actions. Do not publish this static preview as a production service.