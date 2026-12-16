# Payment integration status

This directory defines the planned backend boundary for the static Service Sales catalogue. The catalogue itself remains static and does not accept or verify payments.

Supported target methods: BTC, BCH, XRP (Destination Tag required), ADA, bank transfer USD and EUR. All methods remain disabled until a server deployment, trusted network/bank verification, credentials, security review and end-to-end tests are complete.

The standalone implementation package and exact hosting layout are delivered separately as `digital-wallet-payment-kit.zip`. Do not place real wallet addresses, XRP tags, bank account data, API keys or private keys in this repository.

## Intended integration
1. The browser requests a server-created order using a service code only.
2. The server loads approved price/currency from its own catalogue.
3. The server creates a pending payment attempt and returns a hosted checkout/instructions URL.
4. A trusted server-side verifier checks the chain transaction or bank account credit.
5. Only a verified paid order can trigger fulfillment.

No client-side success redirect, screenshot or customer-supplied reference can mark an order paid. Fail closed: ambiguous verification stays pending/under_review.

## Current state
- No payment API endpoint is deployed.
- No payment provider or blockchain indexer is configured.
- No live checkout is enabled.
- No service is automatically delivered after payment.
