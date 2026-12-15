# Security

See also [`SECURITY.md`](../SECURITY.md).

## Guarantees

- Secrets are not logged or included in `PaystackClient.toJSON()` / `getConfig()`.
- HTTPS is required for API base URLs unless `allowInsecureHttp` is explicitly enabled.
- Webhook verification uses constant-time signature comparison and rejects expired timestamps.
- If `Paystack-Signature` is present but invalid, legacy verification is not used as a fallback.

## Consumer responsibilities

- Store API keys and `whsec_` secrets outside source control.
- Preserve raw webhook body bytes before JSON parsing.
- Acknowledge webhooks quickly and process asynchronously with idempotency.
- Do not retry financial POST operations blindly after ambiguous timeouts.
