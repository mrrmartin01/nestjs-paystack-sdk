# Security Policy

## Supported versions

| Version | Supported |
| --- | --- |
| 0.1.x | Yes (pre-stable development) |

## Reporting a vulnerability

Report security issues privately to the maintainer (`mrrmartin01`). Do not open a public issue for credential leaks, signature bypasses, or other exploitable defects.

Include:

- Affected package and version
- Reproduction steps or proof of concept (kept private)
- Impact assessment

## Security expectations

- Never commit `.env` files or real Paystack secrets.
- Secrets must not appear in logs, errors, or serialized configuration.
- Prefer HTTPS for Paystack API destinations.
- Webhook handlers must verify signatures against raw request bytes before trusting payloads.
- Do not blindly retry financial POST operations after ambiguous timeouts.

Consumer applications remain responsible for idempotency, persistence, reconciliation, and access control around payment workflows.
