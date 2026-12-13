# Mini-app concept: Market Scenario Notebook
Date: 2026-12-13
Status: independent product concept; not the Telegram Hub admin dashboard and not deployed.

## Problem and audience
Adult Telegram users who follow markets need a structured way to record their own assumptions and compare them later with published market snapshots, without receiving trade signals. Audience: adults 18+ interested in financial literacy and personal research.

## Market evidence and competitors
Telegram Mini Apps tracked monthly users reached 163M on 12 Dec 2026 per FindMini; finance/crypto is an established category, but crowded. Source: https://www.findmini.app/sensor/pulse/
Competitors/substitutes: TradingView watchlists, CoinGecko watchlists, CoinMarketCap portfolios, Telegram market-report bots. Differentiation: private scenario journaling and post-hoc reflection, not live trading or portfolio custody.

## Value proposition
Save a dated thesis such as “what would change my view?” then compare the note with later public price snapshots. It encourages disciplined learning and records uncertainty.

## UX
1. Welcome + non-advice disclaimer.
2. Choose a public asset symbol from a curated list.
3. Write a thesis, horizon, and invalidation condition.
4. View saved notes and later compare with available public snapshot.
5. Export/delete notes and configure retention.

## MVP
- Manual note creation/edit/delete.
- Optional public price snapshot sourced server-side with provider and timestamp.
- Clear stale-data indicator and source attribution.
- No buy/sell recommendations, order placement, custody, wallet connection, or guaranteed alerts.

## Monetization hypothesis
Free up to 10 notes; proposed $2–4/month for unlimited notes and export. Payment capability is not present; validate demand and payment compliance before adding it.

## Technical architecture
Independent Telegram Mini App static frontend; separate backend service/module from Telegram Hub. Telegram initData signature must be verified server-side. Use a separate namespace and data tables to prevent mixing with Hub's group-management data. Snapshot provider adapter should be cacheable and provider-compliant.

## Data model / API
`market_notes(id, telegram_user_id, symbol, thesis, horizon, invalidation_condition, created_at, updated_at)`; `market_snapshots(symbol, price, currency, provider, observed_at)`.
API: `GET /api/assets`, `POST /api/notes`, `GET /api/notes`, `DELETE /api/notes/:id`, `GET /api/snapshot/:symbol`. Validate ownership for every note; never accept user_id as authority.

## Roadmap
1. Validate demand with interviews and landing page.
2. Build local-only prototype.
3. Add secure identity and persistence.
4. Add one market-data provider with cache and source timestamp.
5. Test stale-data handling, export/delete, and security.
6. Consider subscription only after retention evidence.

## Costs, risks, compliance
Initial local prototype has negligible hosting cost. Public API usage may have quotas/terms. No paid API or subscription without approval. Risks include stale prices, financial-advice interpretation, Telegram identity spoofing, and personal-note exposure. Explicitly educational and non-personalized; no financial recommendation.

## Metrics
Weekly note creation, 4-week return rate, percent of notes reviewed after horizon, export/delete success, data freshness, and provider failure rate. Revenue is speculative.
