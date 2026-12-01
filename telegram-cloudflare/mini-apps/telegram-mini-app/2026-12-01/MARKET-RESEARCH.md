# Market research addendum — 2026-12-01
## Telegram Skill Sprint (independent product)

### Demand signals
Telegram's official Bot Features page reports 500M+ monthly Mini App users, indicating meaningful distribution potential inside Telegram. It does not prove demand for a new micro-learning product. The official platform supports Mini Apps and Telegram Stars, creating a potential in-app distribution and monetization path after implementation and policy review.

### Competition
Duolingo, Quizlet and established learning bots already own strong habit, quiz and flashcard use cases. The proposed differentiation is one narrow practical lesson and three-question sprint in Persian, not a general language-learning replacement. Validate one skill track with 15–20 users before building more content.

### Monetization and feasibility
A 50–150 Telegram Stars/month premium-track hypothesis is not a live offer. Stars payment, entitlements, refunds, country availability and Telegram policy compliance must be implemented and tested before any paid claim. Initial static prototype costs no paid API; secure Worker/D1 backend is estimated at 2–3 weeks after the 5–8 day prototype.

### Security, privacy and age
Default target 16+; do not target children without a separate age-appropriate design, guardian consent and legal review. Telegram Mini App security research published in August 2026 found security weaknesses in a sample of Mini Apps, and privacy research found frequent undisclosed third-party connections. Treat initData as untrusted until server-verified; minimize data, avoid third-party trackers, set retention limits and provide deletion.

### Sources
- Telegram Bot Features / Mini App reach: https://core.telegram.org/bots/features
- Telegram Web Apps and validation: https://core.telegram.org/bots/webapps
- Telegram Stars: https://core.telegram.org/api/stars
- TENET Mini App security study (Aug 2026): https://arxiv.org/abs/2608.17538
- TeleGapper Mini App privacy study (Aug 2026): https://arxiv.org/abs/2608.13390

**Confidence:** medium for platform distribution; low-to-medium for demand and paid conversion of this specific learning format.
