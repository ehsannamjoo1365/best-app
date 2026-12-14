# Social Connect Hub

A scoped, browser-only MVP for organizing opted-in contacts and preparing multichannel campaign drafts.

## Included in this change

- Add contacts individually, assign one or more groups, and record recipient consent.
- Create groups and import contacts from CSV (name,handle,groups,consent; separate group names with |).
- Search and remove contacts.
- Manually record a contact's verified network connection from the supported list.
- Select all eligible contacts, individual contacts, or one or more groups.
- Select destination networks per eligible contact; the UI shows how many selected contacts are connected to each network.
- Compose text with optional image/video metadata, then save a local campaign draft.
- Persian/English interface, RTL/LTR direction, and light/dark theme.

## Supported network labels

Telegram, WhatsApp Business, Instagram, Facebook/Messenger, YouTube, TikTok, LinkedIn, X, Soroush, Eitaa, Rubika, Bale, and Shad.

A label in the UI is not an integration. Connections are manually recorded and must be independently verified with the contact's authorization.

## Explicitly not implemented

- Automatic discovery or scraping of a person's social accounts.
- OAuth, official API adapters, account-token storage, or provider authorization.
- Sending, scheduling, retries, queues, webhooks, or delivery receipts.
- Server database, multi-user authentication, cross-device synchronization, or encrypted storage.
- Uploading media to a provider. The browser stores campaign text and media filename/type metadata only.

The Save Campaign button only creates a local draft. It never sends a message. Data is stored in this browser's localStorage and is not encrypted or synchronized. Do not enter secrets or sensitive personal data.

## Safety and compliance boundaries

Only add contacts who have a lawful basis and appropriate consent for the intended communication. Use official provider APIs and their permission, rate, content, and opt-in requirements before implementing any publishing integration. Do not scrape private accounts, infer undisclosed social profiles, bypass platform restrictions, or send unsolicited bulk messages.

## Run

Open index.html in a modern browser. No build step or third-party dependency is required.

## Verification status

This is a front-end prototype only. It is not a production messaging service and has not been connected to any social network.

## Automated checks

Run `node social-growth-platform/tests/validate.mjs` from the repository root. The scoped GitHub Actions workflow validates inline JavaScript syntax, consent gating, audience targeting, draft-only behavior, and CSV parsing (including quoted commas, escaped quotes, and multiline fields).
