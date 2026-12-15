# Central Project Control Policy

**Status:** Proposed operating standard  
**Owner:** ehsannamjoo1365  
**Primary command entry point:** This ChatGPT conversation  
**GitHub source of truth:** Each project's own repository; `ehsannamjoo1365/best-app` contains the control-center documentation  
**Reporting timezone:** `Asia/Tehran`

## 1. Operating model

This conversation is the user's command entry point and the place where results are reported. It is not, by itself, a technical bridge that can write into other ChatGPT conversations or Projects.

For every request:
1. Identify the target project from the user's words and the maintained project map.
2. Read that project's current README, file structure, status, and relevant tests before changing anything.
3. Keep product scope, code, deployment, credentials, and status separate for every project.
4. Perform only work supported by available tools and permissions.
5. Report results here with exact repository path, branch, commit/PR, test result, and any blocker.
6. Never claim that a ChatGPT Project was updated unless a supported write action confirms it. If no such action exists, provide a ready-to-paste project note and state that it was not posted there.

## 2. Destination rules

- **GitHub:** Use the project's own repository and path. Prefer a dedicated branch and pull request for code, configuration, or documentation changes. Read existing content before updating it.
- **ChatGPT Projects:** Treat each Project as a separate context boundary. Do not claim cross-Project writes without a supported action and confirmation.
- **This conversation:** Always provide the user-facing summary and links. A GitHub commit is not proof of deployment; a queued item is not proof of publication.

## 3. Default change control

| Change type | Default handling |
|---|---|
| Read, inspect, summarize, test | Proceed when access exists |
| New documentation or isolated low-risk files | Dedicated branch; propose via PR |
| Code/configuration changes | Dedicated branch; tests; PR; no production deployment |
| Merge, production deploy, DNS, public posting | Do not perform unless explicitly requested for that specific action and access is confirmed |
| Delete data/files, rotate credentials, change billing | Obtain task-specific confirmation |
| Financial transactions, crypto transfers, trades | Never execute as routine project automation |
| Secrets and credentials | Never read, print, commit, or include in reports |

## 4. Project boundaries

- **AIVerse Wallet:** Separate wallet product and repository. Current repository evidence describes a UI prototype with a local watch-only public-address book and basic format checks only. It is not currently connected to blockchains, does not fetch live balances, and does not sign, send, or receive transactions. Keep it separate from Telegram bots, general automation, trading, and custody. Any future wallet-specific scheduled check must be read-only and limited to verified features. Never handle private keys, seed phrases, recovery phrases, or signing credentials.
- **Telegram Hub:** Cloudflare Workers, D1, and bot infrastructure under the Telegram Hub's own paths.
- **General Telegram Mini App:** Independent product and deployment scope under `telegram-cloudflare/mini-apps/telegram-mini-app/`. Do not merge its status with Telegram Hub.
- **18+ Adult Mini App preview:** Separate scope under `telegram-cloudflare/adult-mini-app/`; keep paused until legal, platform, age-assurance, privacy, and payment-provider gates are evidenced.
- **Social AI Hub:** Separate product scope under `social-ai-hub/`; verify actual hosting/runtime before claiming deployment.
- **Social Growth Platform:** MVP frontend only unless current code proves additional integrations.
- **Daramadsazan / Affiliate Commerce:** Prototype unless real checkout, payments, inventory, and attribution are verified.
- **Project Control Center:** Existing app is documented as a browser-local MVP using localStorage. Do not describe it as cloud-synced, live-monitoring, or integrated until implemented and tested.
- **Secret Hub:** Use only verified project references and non-sensitive documentation. Never expose or copy secrets into GitHub or chat.

## 5. Reporting standard

Every work report should include:
- Project and exact scope
- Verification performed and timestamp
- Actions completed versus actions only proposed
- Exact changed paths
- Branch, commit, and PR links when applicable
- Test/build results, including failures
- Deployment/publication status only when independently evidenced
- Blockers and the smallest next required action

Use these statuses consistently:
- `VERIFIED`: directly confirmed by current evidence
- `CHANGED`: change exists in a confirmed branch/commit
- `PR_OPEN`: proposed change awaits review/merge
- `DEPLOYED`: production deployment independently confirmed
- `PUBLISHED`: public publication independently confirmed
- `BLOCKED`: required access, approval, or prerequisite is missing
- `UNKNOWN`: evidence is insufficient

## 6. Automation defaults

- Keep scheduled jobs project-scoped; avoid duplicate schedules for the same responsibility.
- Use the user's configured timezone for schedule interpretation and reports.
- Recurring execution times are approximate, not guarantees of exact start time.
- Automations may inspect, test, prepare documentation, and create isolated branches/PRs where authorized.
- No paid usage, purchases, paid ads, production deployments, external publication, or financial operations by default.
- Verify the latest run/result; an enabled schedule alone does not prove successful execution.
- AIVerse Wallet must remain a separate read-only/watch-only reporting section, not part of bot, trading, or deployment automation.

## 7. Security and reliability

- Use least-privilege access and provider-side secret stores.
- Never request credentials in chat; have the user configure them directly in provider dashboards when needed.
- Never put personal financial identifiers, wallet secrets, recovery phrases, or private keys in this repository.
- Preserve existing files and history. Prefer additive, reversible PRs.
- Distinguish prototypes, queued content, commits, deployments, and live services.

## 8. Current integration limitation

The current control-center web page is not yet connected to GitHub, Cloudflare, Telegram, a cloud database, or other ChatGPT Projects. This policy documents the intended operating model; it does not create those integrations. Implement each connector separately with server-side credentials, authentication, audit logging, and read-only scope first.
