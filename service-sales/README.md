# Service Sales — bilingual catalogue and landing-page templates

This is a **standalone, static, no-build** service catalogue for the projects in this repository. It is intentionally separate from Telegram Hub runtime code and from the independent Telegram Mini App. Nothing here changes Worker routes, D1, bot webhooks, app assets, deployment configuration or DNS.

## Pages

- `index.html`: bilingual service catalogue (Persian RTL / English LTR).
- `service.html?id=<service-id>`: reusable service detail page with scope, exclusions, readiness notes and a local enquiry-text copier.
- `data/services.json`: service content and status records.
- `assets/styles.css`: custom design system and responsive layout.
- `assets/catalog.js` and `assets/service.js`: language switching and catalogue/detail rendering.
- `templates/README.md`: reusable layout variants and authoring rules.\n- `templates/*.template.md`: ready-to-copy website, mobile-app, automation, design/content and maintenance/support service briefs.\n- `templates/service-record.template.json`: bilingual catalogue record starter; new records remain on hold until verified.

## Run locally

From the repository root:

```bash
python -m http.server 8000
```

Open `http://localhost:8000/service-sales/`. No package install, build command, framework, CDN or remote font is required. The page uses `fetch()`, so open it through a local static server rather than `file://`.

## Current catalogue entries

| Service | Current presentation | Scope note |
|---|---|---|
| Telegram Group Assistant | Pilot review only | Welcome event, `/rules`, `/id`; live deployment and bot tests still required. |
| Telegram Admin Announcements | Pilot review only | Owner-controlled destination registration and manual `/notify`; live delivery must be tested. |
| AIVerse Market Brief (Cloudflare Worker) | Pilot review only | Price/market summary, `/preview`, `/sendnow`; sources can fail or be delayed. |
| AIVerse Market Bot (Python) | Separate pilot review only | Python polling, SQLite and scheduled reports; requires persistent VPS/container hosting and is not the Cloudflare Worker bot. |
| Social Growth Hub | Prototype preview only | Local drafts, manual contacts/groups/CSV and consent records; no sending or scheduling. |
| Social AI Hub | Operational sale on hold | MVP; no OAuth, live social publishing or payments. |
| Partner Commerce | Operational sale on hold | Sample catalogue/referral prototype; no real checkout or commission ledger. |

The catalogue describes repository-level capabilities; it does not claim that any Telegram bot is live. Price values for the Telegram pilot packages are proposed placeholders from the sales plan, not approved/charged tariffs. Market Bot and prototype entries do not have a live price.

## Enquiry behaviour and launch blockers

- The enquiry form **only copies a request message into the visitor's clipboard**. It does not submit to a server, email, Telegram, CRM or database.
- No payment provider, checkout, order database, analytics tracker or customer account is included.
- The verified public contact channel is Telegram `@hayperdigitalearmin` (`https://t.me/hayperdigitalearmin`). The service detail page displays this link and includes it in copied enquiry text. The enquiry form still does not send messages automatically.
- Before accepting payment for a Telegram service, deploy and test the selected Worker and bot, verify Telegram permissions, validate destination ownership/consent, and define support terms.
- Do not market the prototypes as connected social-network automation, paid SaaS or a real online store.

## Language, privacy and accessibility

- Persian is the default language with RTL direction; English switches the page to LTR.
- No external libraries, fonts, images, tracking scripts or third-party assets are loaded.
- Visitor-entered enquiry information is used only to construct text locally for copying. It is not stored by this template or sent to a server.
- Input lengths are bounded and dynamic text is escaped before rendering.

## Reuse for other projects

Copy `service.html`, use the same shared CSS/JS and add a new record in `data/services.json`. Every record should include:
- actual implemented capabilities only;
- exclusions and unfinished work;
- a readiness label and honest technical caveat;
- pricing only when approved and supported;
- a real source/documentation URL;
- no testimonials, ratings, uptime promises or customer logos unless independently evidenced.

## Template research / licensing decision

A free MIT-licensed Start Bootstrap landing-page project was reviewed: https://github.com/StartBootstrap/startbootstrap-landing-page. It is a Bootstrap-based multipurpose landing page, and its repository states that the code is MIT-licensed. For this workspace, the shipped layout was authored specifically for Persian RTL/English LTR, service-scope transparency and no-build static hosting. No third-party template code, assets or fonts were copied into this directory. This avoids an unnecessary runtime dependency while retaining a custom reusable template.

## Validation

The JSON is stored as UTF-8. Validate it with:

```bash
python -m json.tool service-sales/data/services.json > /dev/null
node --check service-sales/assets/catalog.js
node --check service-sales/assets/service.js
node service-sales/tests/validate.mjs\n\nGitHub Actions also runs the same checks for pull requests touching `service-sales/` and for updates to `main`.
```

A successful local static preview is not a production deployment. Host it only after the actual domain document root and publishing permissions are confirmed.
