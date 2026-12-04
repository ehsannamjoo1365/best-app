# Architecture
- Runtime: static HTML/JS compatible with PHP shared hosting; no PHP endpoint required for MVP.
- Flow: non-identifying alias + usage scope + expiry -> local list -> export.
- Data/API: no external API/database in MVP; no contract/document upload.
- Security: local-only, clear delete/export; do not treat entries as evidence of consent or ownership.
- Tests: date parsing/timezone display, empty fields, export escaping, keyboard and screen-reader labels.
- Roadmap: synthetic-data validation, reminder export, only later consider authenticated PHP/MySQL storage after security review.