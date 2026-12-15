# Migration

Pre-stable (`0.x`) APIs may change without a major bump. Breaking changes between published versions will be listed here and in `CHANGELOG.md`.

## From ad-hoc Paystack `fetch` / Axios calls

1. Replace manual Bearer headers with `PaystackClient` (or NestJS `PaystackService`).
2. Prefer typed resource methods (`paystack.transaction.initialize(...)`) over raw paths.
3. Catch `PaystackApiError` / `PaystackAuthenticationError` / `PaystackRateLimitError` instead of inspecting status codes ad hoc.
4. For webhooks, migrate to `PaystackWebhookVerifier` (current `Paystack-Signature`) and keep legacy `X-Paystack-Signature` only as a fallback when the current header is absent.

## NestJS module options

| Option | Notes |
| --- | --- |
| `secretKey` | Required secret key (`sk_...`) |
| `webhook.signingSecrets` | Current webhook secrets (`whsec_...`) |
| `webhook.legacySecretKey` | Optional; defaults to module `secretKey` for legacy HMAC |
| `httpAdapter` | Optional custom / Axios adapter |

See [`configuration.md`](./configuration.md) and [`webhooks.md`](./webhooks.md).
