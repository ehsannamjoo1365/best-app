# Mini-app concept: Community Event RSVP Board
Date: 2026-12-05
Status: concept/specification only; independent of Telegram Hub and not implemented.

## Problem and audience
Telegram community organizers coordinate workshops, meetups, classes, and online sessions through fragmented chat replies. A Mini App can provide a compact event page and RSVP count without installing a separate app. Audience: community organizers and adult members (18+ for initial release).

## Market evidence and competitors
- A third-party FindMini snapshot dated 29 Nov 2026 identifies communication and business/work as meaningful Telegram Mini App categories; its click data suggests communication tools are searched more than their share of listings. This is a directional signal, not a revenue guarantee: https://www.findmini.app/read/what-are-telegram-mini-apps/
- Telegram's official Mini Apps documentation supports in-Telegram JavaScript interfaces: https://blogfork.telegram.org/bots/webapps
- Alternatives: Telegram polls, Google Forms, Luma, Partiful, and event plugins. The differentiator is a reusable, chat-native event card with low-friction RSVP.

## Value proposition
A single mobile-first event page with date/time, location or online link, RSVP choice, and shareable Telegram entry point. Keep the first version free of payments and sensitive profile collection.

## UX flow
1. Open event link in Telegram.
2. View title, schedule, timezone, short description, and accessibility notes.
3. Choose Going / Maybe / Can't attend.
4. Review own RSVP and public aggregate counts.
5. Organizer view shows aggregate attendance and CSV-free summary.

## MVP and age
18+ initial scope. No children’s accounts, direct messaging, or public attendee directory. Features: create/edit/cancel event, RSVP, capacity cap, timezone-aware display, share event link, aggregate count, organizer role. No ticket sales or payment.

## Monetization
Freemium: up to 3 active events free; proposed $3–$8/month for more events, custom branding, and export. Pricing must be validated with organizer interviews; no guaranteed revenue.

## Architecture
- Telegram Mini App frontend using official WebApp SDK.
- Separate Worker endpoints and D1 schema under this product namespace; do not reuse Hub bot tables without explicit migration.
- Telegram initData validated server-side.
- D1 tables: events, event_organizers, rsvps, invite_tokens, audit_events.
- No payment provider in MVP.

## API sketch
POST /api/events; GET /api/events/{slug}; PATCH /api/events/{id}; POST /api/events/{id}/rsvp; GET /api/events/{id}/summary.
Require signed initData, organizer authorization, input validation, rate limits, and idempotent RSVP writes.

## Privacy/security
Store Telegram user ID only where needed to prevent duplicate RSVP; display aggregate counts by default. Do not expose attendee identities unless organizer explicitly enables it with clear notice. Provide delete/cancel flows and retention limits. Protect invite tokens from enumeration. WCAG-oriented contrast, keyboard navigation, reduced motion, and readable Persian/RTL support.

## Cost and risk
Low initial infra cost on Workers/D1 free tiers if within limits. Main risks: spam RSVPs, time-zone errors, public link scraping, and local event liability. Capacity limits and rate limits mitigate abuse. No paid services required for prototype.

## Success metrics
Event creation completion, RSVP conversion, repeat organizer rate, cancellation rate, duplicate/abusive RSVP rate, and support burden.

## Roadmap
1. Static event page and RSVP prototype (2 days).
2. Authenticated Worker API + D1 (3–4 days).
3. Organizer controls, capacity and cancellation (3 days).
4. Abuse tests, accessibility, privacy review (2–3 days).

## Repository fit
Current `telegram-cloudflare/mini-apps/telegram-mini-app/` path did not exist when inspected. Existing `telegram-cloudflare` has Worker/D1 bot code and tests, but this concept is a separate Telegram Mini App product. No production capability is claimed and no code was deployed.
