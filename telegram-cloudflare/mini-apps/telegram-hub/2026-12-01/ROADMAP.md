# Roadmap — Telegram Hub Setup & Health Desk

1. **Contract verification:** inspect current Worker routes and tests; pin exact GET /health response and auth/rate-limit behavior.
2. **Static checklist MVP (2–4 days):** four bot profiles, required variable names only, local checklist state and redacted report.
3. **Health integration:** add read-only health fetch only after contract tests; no secrets or D1 data exposure.
4. **Admin hardening:** add authentication only if private diagnostics become necessary; scope to least privilege.
5. **Pilot:** test with 8–12 bot operators and measure diagnosis time and false-positive status.
6. **Revenue gate:** validate demand before adding workspace history or billing.

Exit criteria: no token values displayed, no deploy/modify action, no false production-readiness claim.
