# Adult Telegram Mini App — 18+ Content Requirements

Status: project specification update only. This document does not authorize deployment, public distribution, payment activation, or automated publication.

## Audience and visible classification
- Display a clear **18+ / Adults Only** label on the mini-app entry screen, content cards, episode pages, and relevant promotional surfaces.
- Show an age notice before access to adult-themed material.
- Implement a meaningful age-verification and access-control flow before enabling access; a self-declared checkbox alone must not be represented as robust age assurance.
- Keep the mini-app separate from Telegram Hub and preserve the existing project structure.

## Story and video writing direction
- Adult romance stories may include consensual sexual relationships as part of the plot, character development, and relationship dynamics.
- Every character involved in romantic or sexual relationships must be explicitly and unambiguously 18 years of age or older; prefer clearly adult characters (25+).
- Relationships and intimate situations must be consensual between adults. Do not depict coercion, exploitation, intoxication-based inability to consent, hidden recording, or non-consensual acts as erotic content.
- Keep sexual intimacy non-graphic and non-explicit in generated scripts and videos: emotional intimacy, romantic tension, dialogue, affection, and a fade-to-black transition are acceptable; do not describe or show explicit sexual acts or graphic genital detail.
- Stories must be fictional and must not use a real person's likeness, identity, or private intimate material without documented permission.
- Use English as the primary language for scripts, narration, subtitles, and metadata.

## Existing episode and subscription plan
- Produce three connected episodes per daily story arc, targeting four minutes each (twelve minutes total).
- Episode 1: free.
- Episodes 2 and 3: VIP subscription access.
- Preserve continuity of characters, timeline, setting, and plot across all three episodes.

## Legal, platform, privacy, and distribution gates
- Do not publish, monetize, or automate distribution until the applicable laws, Telegram policies, hosting rules, payment-provider rules, content rights, privacy requirements, and age-assurance requirements have been reviewed and confirmed for each intended market.
- Germany/EU is the currently specified target market. Exclude Iran as requested, but do not assume every other country is eligible; enable only countries individually verified as lawful and supported by the distribution platform.
- Apply country restrictions server-side. Do not rely only on client-side hiding or a language setting.
- Collect the minimum personal data necessary for age assurance; document purpose, retention, access, and deletion controls.
- If any legal or platform requirement cannot be verified, keep the relevant production/publication/payment step disabled and report the blocker.

## Scope of this change
- Add these requirements to the existing adult Telegram Mini App project only.
- Do not create a separate product.
- Do not overwrite or delete existing files.
- Do not deploy publicly or enable publication/payment automation as part of this specification-only update.
