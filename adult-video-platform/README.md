# After Hours — Adult Video Platform Web MVP

A separate responsive PHP web prototype for the adult-fiction project. This directory is deliberately independent from `telegram-cloudflare/adult-mini-app/`; the Telegram Mini App preview is not this website and must not be merged into this scope.

## Current implementation

- Responsive dark editorial catalog UI.
- Search and category filters over clearly labelled demo stories.
- Story detail route with a non-functional player placeholder.
- Session-based 18+ self-attestation UI and CSRF token for the age form.
- Sample data only; no user accounts, database connection, uploads, streaming, checkout, VIP entitlement, or admin panel are implemented.

All sample stories are fictional, use clearly adult characters, and keep intimate content non-graphic. No real-person likenesses or unlicensed media should be added.

## Runtime target

The user's previously documented AtWebPages plan supports PHP 8.4 and MySQL 8.0. This MVP uses PHP 8+ syntax and can be previewed with PHP's built-in server:

```bash
php -S 127.0.0.1:8080 -t adult-video-platform
```

Open `http://127.0.0.1:8080`.

## Deployment steps

1. Confirm the exact hosting account and document root for this project. Do not upload over another live site.
2. Upload this directory's contents to a dedicated subdirectory or confirmed project document root.
3. Configure HTTPS before enabling any accounts or content.
4. Create a dedicated MySQL 8 database and apply `schema.sql` only after reviewing the database target.
5. Implement secure authentication, server-side authorization, provider-based age assurance, and deny-by-default jurisdiction eligibility.
6. Integrate an approved video object store/CDN using private objects and short-lived signed playback URLs.
7. Integrate only a payment provider whose written terms permit adult content in each target country. Verify signed webhooks and idempotency server-side.
8. Add admin review, copyright/consent records, takedown, abuse reporting, moderation, backups, audit logging and privacy controls.
9. Run security, accessibility, mobile, payment, geo-block and recovery tests before public release.

## Important limitations

The age checkbox is a demonstration only and is not legal age verification. The VIP call-to-action is intentionally disabled. The player is a placeholder. This prototype must not be represented as a live streaming or paid service.

The free-hosting account's documented limits (1 GB disk, 5 GB monthly traffic, one MySQL database, no SSH/Python/Cron) make it suitable for a lightweight prototype, not high-volume video delivery. Video files should not be served from this shared host; use an authorized external object-storage/CDN provider after reviewing its adult-content terms.

## Legal and trust requirements

- Publish only content with documented rights and participant consent.
- Exclude minors, age-ambiguous characters, coercion, non-consensual content, exploitation and non-consensual deepfakes.
- Apply jurisdiction rules server-side; deny unknown or unreviewed locations by default.
- Implement applicable GDPR/privacy notices, data minimization, retention controls and user-rights workflows for EU visitors.
- Provide clear copyright, privacy, terms, contact, complaint and takedown routes before launch.
