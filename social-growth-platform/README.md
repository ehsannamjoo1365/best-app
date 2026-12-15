# Social Growth Hub / Social Connect Hub

Responsive, browser-only MVP for planning social content and organizing consented contacts for multichannel campaign preparation.

## Preserved Social Growth Hub features

- Persian RTL content-planning dashboard and platform-specific draft composer.
- Local content draft persistence using the existing `sgh_posts_v1` storage key.
- Content draft list and AI-assistant placeholder.
- Existing product positioning: compliant organic growth; no fake followers, likes, views, or automated engagement.

## Social Connect Hub additions

- Add contacts individually, assign one or more groups, and record recipient consent with a source and date; existing contacts can update or revoke the record.
- Create groups and import contacts from CSV (`name,handle,groups,consent`; separate group names with `|`). Quoted commas, escaped quotes, and multiline fields are supported.
- Search and remove contacts.
- Manually record a contact's verified network connection from the supported list.
- Select all eligible contacts, individual contacts, or one or more groups.
- Select destination networks per eligible contact; the UI shows how many selected contacts are connected to each network.
- Compose campaign text with optional image/video selection, then save a local campaign draft.
- Export a local JSON backup of contacts, groups, consent records, and campaign drafts.
- Persian/English interface, RTL/LTR direction, and light/dark theme.

## Supported network labels

Telegram, WhatsApp Business, Instagram, Facebook/Messenger, YouTube, TikTok, LinkedIn, X, Soroush, Eitaa, Rubika, Bale, and Shad.

A label in the UI is **not** an integration. Connections are manually recorded and must be independently verified with the contact's authorization.

## Explicitly not implemented

- Automatic discovery or scraping of a person's social accounts.
- OAuth, official API adapters, account-token storage, or provider authorization.
- Sending, scheduling, retries, queues, webhooks, or delivery receipts.
- Server database, multi-user authentication, cross-device synchronization, or encrypted storage.
- Uploading media to a provider. The browser stores campaign text and media filename/type metadata only.

The JSON backup is generated in the browser only when the user clicks Export; store the downloaded file securely. The Save Campaign button only creates a local draft. It never sends a message. Data is stored in this browser's localStorage and is not encrypted or synchronized. Do not enter secrets or sensitive personal data.

## Safety and compliance boundaries

The source/date fields are an audit aid, not proof that consent is legally valid. Keep the original opt-in evidence securely and honor withdrawal promptly. Only add contacts who have a lawful basis and appropriate consent for the intended communication. Use official provider APIs and their permission, rate, content, and opt-in requirements before implementing any publishing integration. Do not scrape private accounts, infer undisclosed social profiles, bypass platform restrictions, or send unsolicited bulk messages.

## Run

Open `index.html` in a modern browser. No build step or third-party dependency is required.

## Automated checks

Run `node social-growth-platform/tests/validate.mjs` from the repository root. The scoped GitHub Actions workflow validates inline JavaScript syntax, auditable consent source/date validation, audience targeting, draft-only behavior, preservation of the original content planner, and CSV parsing (including quoted commas, escaped quotes, and multiline fields).

## Verification status

This is a front-end prototype only. It is not a production messaging service and has not been connected to any social network.

## Service preview page

The current browser-only capabilities and explicit non-implemented items are described in [`../service-sales/service.html?id=social-growth-hub-preview`](../service-sales/service.html?id=social-growth-hub-preview). This is a prototype preview only: it does not send, schedule or deliver social messages.


## Cloudflare backend foundation (not deployed)

A separate Worker/D1 foundation now lives in [`worker/`](worker/README.md). It contains a fail-closed health-only Worker and a tenant-scoped initial D1 schema. It does **not** add login, API writes, provider connections, scheduling, or message delivery. The browser MVP remains local-only until authentication, authorization, consent enforcement, and provider-specific official API adapters are implemented and reviewed.

Do not deploy the scaffold as a production messaging API. Do not enable billing, paid plans, or auto-reload. See [Worker setup and limitations](worker/README.md).
