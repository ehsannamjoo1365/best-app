# Architecture — Reply Tone Clinic

- Stack: PHP 8.x compatible with Social AI Hub; MySQL is unnecessary for the first local/rule-based version.
- UI: server-rendered RTL form, accessible labels, keyboard navigation and clear copy action.
- Domain: deterministic rules for empathy, clarity, claims and sensitive-data warnings; no AI call in MVP.
- Security: CSRF token, output escaping, length limits, rate limiting, no raw-text persistence, HTTPS.
- Integration: no social OAuth, publishing, CRM or automatic replies. Optional AI later only via server-side secret and explicit opt-in.
- Tests: rule unit tests, XSS/CSRF checks, RTL/mobile smoke tests, privacy test proving text is not persisted.
