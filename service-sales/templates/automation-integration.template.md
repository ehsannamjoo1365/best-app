# Automation / bot / integration service page template

**Persian title:** طراحی و راه‌اندازی ربات و اتوماسیون  
**English title:** Bot & Workflow Automation

## Outcome
A documented automation workflow with explicitly named triggers, actions, permissions and failure behavior.

## Scope fields to complete
- Trigger and schedule, including timezone.
- Input sources and output destinations.
- Bot commands, roles and authorization rules.
- Rate limits, retries, idempotency and audit logs.
- Secret storage location (never expose secret values).
- Monitoring, alerting and operator handover.
- Required customer-owned accounts and permissions.

## Explicit exclusions to select
- Unverified integrations or unsupported platforms.
- Always-on hosting, paid APIs and messaging costs unless included.
- Actions requiring customer approval that are not configured.
- Production deployment until credentials, tests and authorization are verified.

## Acceptance checks
- Authorized and unauthorized paths are tested.
- Duplicate events do not cause duplicate actions.
- Rate limiting and failure recovery are exercised.
- Secrets are referenced by name only in documentation.
- A rollback and incident contact path are defined.

Never promise that a bot is online or delivering messages based only on a successful build.
