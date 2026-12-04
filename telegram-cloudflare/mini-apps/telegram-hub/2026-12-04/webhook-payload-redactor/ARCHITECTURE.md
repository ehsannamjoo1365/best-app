# Architecture
- Runtime: static JavaScript served as an asset; no Worker API required for MVP.
- Flow: user paste -> JSON.parse -> recursive key-based masking -> preview/copy.
- Persistence: none; no localStorage, network, telemetry or database.
- Security: never handle actual bot tokens; redact common keys only; manual review required.
- Tests: valid/invalid JSON, nested objects, arrays, case-insensitive key matching, false-negative warning.
- Roadmap: unit tests with synthetic fixtures, custom key rules, accessible status announcements.