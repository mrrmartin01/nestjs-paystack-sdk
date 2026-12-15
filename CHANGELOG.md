# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Nest webhook `enableLegacySignature` opt-out for API-key `X-Paystack-Signature` fallback.
- Broader error-detail redaction (`signingSecrets`, `legacySecretKey`, `authorization_code`, etc.).

### Fixed

- Axios adapter no longer attaches raw Axios errors as `cause` (prevents `Authorization` header leaks).
- NestJS package depends on publishable `@mrrmartin01/paystack-core@0.1.0` instead of `workspace:*`.

## [0.1.0] - TBD

### Added

- Examples (`standalone-typescript`, `nestjs-basic`, `nestjs-async-config`, `nestjs-webhooks`), export/clean-install verification scripts, and coverage thresholds in CI.
- Webhook verification: current `Paystack-Signature`, legacy `X-Paystack-Signature`, Nest guard/decorators.
- NestJS integration: `PaystackModule.forRoot` / `forRootAsync`, DI tokens, and `PaystackService`.
- Remaining documented API resources (splits, subaccounts, plans, subscriptions, products, pages, payment requests, settlements, transfer control, bulk charges, integration, disputes, verification, miscellaneous, DVA, terminals, virtual terminals, Apple Pay, direct debit, orders, storefronts, preauthorization).
- First API resources: Transactions, Customers, Charges, Refunds, Transfer recipients, Transfers.
- Endpoint coverage matrix in `docs/api-coverage.md` (audited against official Paystack docs).
- Shared `BaseResource` helpers for resource clients.
- Core HTTP infrastructure: `PaystackClient`, `RequestExecutor`, `FetchAdapter`, `AxiosAdapter`.
- Configuration validation with HTTPS enforcement and `allowInsecureHttp` opt-in.
- Error hierarchy with secret redaction (`PaystackError` and subclasses).
- Query serialization, timeouts/cancellation, and Paystack response envelope handling.
- Monorepo foundation with Bun workspaces.
- Package shells for `@mrrmartin01/paystack-core` and `@mrrmartin01/nestjs-paystack` at `0.1.0`.
- Strict TypeScript baseline, ESLint, Prettier, Vitest, and GitHub Actions CI.
