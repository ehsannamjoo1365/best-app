# Central Project Control Policy

**Status:** Proposed operating standard  
**Owner:** ehsannamjoo1365  
**Primary workspace:** This ChatGPT conversation  
**GitHub source of truth:** `ehsannamjoo1365/best-app` and each project's own repository  
**Timezone for schedules and reports:** `Asia/Tehran`

## 1. Operating model

This conversation is the user's command entry point and the place where every result is reported. It is not, by itself, a technical bridge that can write into other ChatGPT conversations or Projects.

For every request:
1. Identify the target project from the user's words and known project map.
2. Read that project's current README, file structure, status, and relevant tests before changing anything.
3. Keep product scope, code, deployment, credentials, and status separate for every project.
4. Do the work that available tools and permissions actually support.
5. Report the result here with exact repository path, branch, commit/PR, test result, and any blocker.
6. Never claim that a ChatGPT Project was updated unless a supported write action confirms it. If no such action exists, provide a ready-to-paste project note and say it was not posted there.

## 2. Destination rules

- **GitHub:** Use the project's own repository and path. Prefer a dedicated branch and pull request for code, configuration, or documentation changes. Do not overwrite or delete existing work without first reading it.
- **ChatGPT Projects:** Treat each Project as a separate context boundary. Use project-specific notes only when a supported destination/write mechanism is available. Otherwise report the limitation and provide the exact text for manual placement.
- **Current conversation:** Always provide the user-facing summary and links here. A GitHub commit is not proof of deployment; a queued item is not proof of publication.

## 3. Default change-control settings

| Change type | Default handling |
|---|---|
| Read, inspect, summarize, test | Proceed when access exists |
| New documentation or isolated low-risk files | Dedicated branch; propose via PR |
| Code/configuration changes | Dedicated branch; tests; PR; no production deployment |
| Merge, production deploy, DNS, public posting | Do not perform unless explicitly requested for that specific action and the required access is confirmed |
| Delete data/files, rotate credentials, change billing | Stop and obtain explicit task-specific confirmation |
| Financial transactions, crypto transfers, trades | Never execute as part of routine project automation |
| Secrets and credentials | Never read, print, commit, or include in reports |

## 4. Project separation and known boundaries

- **Telegram Hub:** Cloudflare Workers, D1, and bot infrastructure under `telegram-cloudflare/`.
- **Telegram Mini App:** Independent product and deployment scope under `telegram-cloudflare/mini-apps/telegram-mini-app/`. Do not merge its status with Telegram Hub.
- **Social AI Hub:** Separate product scope under `social-ai-hub/`; verify the actual hosting/runtime before claiming deployment.
- **Social Growth Platform:** MVP frontend only unless current code proves additional integrations.
- **Affiliate Commerce:** Prototype only unless real checkout, payments, inventory, and attribution are verified.
- **Project Control Center:** The existing `project-control-center/` app is currently documented as a browser-local MVP using localStorage. Do not describe it as cloud-synced, live-monitoring, or integrated until those features are implemented and tested.
- **Adult-content project:** Keep paused until applicable law, platform rules, age/consent safeguards, and distribution permissions are verified from authoritative evidence.

## 5. Reporting format

Every work report should include:
- Project and exact scope
- Verification performed and timestamp
- Actions completed versus actions only proposed
- Exact changed paths
- Branch, commit, and PR links when applicable
- Test/build results (including failures)
- Deployment/publication status only when independently evidenced
- Blockers and the smallest next required action

Use these status values consistently:
- `VERIFIED`: directly confirmed by current evidence
- `CHANGED`: change exists in a confirmed branch/commit
- `PR_OPEN`: proposed change awaits review/merge
- `DEPLOYED`: production deployment independently confirmed
- `PUBLISHED`: public publication independently confirmed
- `BLOCKED`: required access, approval, or prerequisite is missing
- `UNKNOWN`: evidence is insufficient

## 6. Automation defaults

- Keep existing scheduled jobs project-scoped; do not create duplicate schedules for the same responsibility.
- Use `Asia/Tehran` for user-facing schedule interpretation and reports.
- Daily scheduled execution is approximate, not a guarantee of exact start time.
- Automations may inspect, test, prepare documentation, and create isolated branches/PRs where authorized.
- No paid usage, purchases, paid ads, production deployments, external publication, or financial operations by default.
- Do not infer that a scheduled run completed successfully merely because a schedule exists. Verify its latest run/result.

## 7. Security and reliability

- Use least-privilege access and keep credentials in provider secret stores.
- Never request credentials in chat; ask the user to configure them directly in the provider dashboard when necessary.
- Do not place personal financial identifiers, wallet secrets, recovery phrases, or private keys in this repository.
- Preserve existing files and history. Prefer additive changes and reversible PRs.
- Distinguish prototypes, queued content, commits, deployments, and live services.

## 8. Known integration limitation

The current control-center web page is not yet connected to GitHub, Cloudflare, Telegram, a cloud database, or other ChatGPT Projects. This policy documents the intended operating model; it does not create those integrations. Implement each connector separately with server-side credentials, authentication, audit logging, and read-only scope first.
