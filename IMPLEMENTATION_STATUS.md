# Implementation Status

**Current milestone:** Milestone 7 — Quality assurance (complete)  
**Next milestone:** Milestone 8 — Release  
**Target version:** `0.1.0`  
**Last updated:** 2026-12-15

## Milestone progress

| Milestone | Description | Status |
| --- | --- | --- |
| 1 | Repository foundation | Complete |
| 2 | Core HTTP infrastructure | Complete |
| 3 | First API resources | Complete |
| 4 | Remaining API resources | Complete |
| 5 | NestJS integration | Complete |
| 6 | Webhooks | Complete |
| 7 | Quality assurance | Complete |
| 8 | Release | Pending |

## Completed

### Milestones 1–6

- Monorepo, HTTP pipeline, documented API resources, NestJS module/service, webhook verification (Core + Nest).

### Milestone 7

- Example apps: `standalone-typescript`, `nestjs-basic`, `nestjs-async-config`, `nestjs-webhooks`.
- Docs polish: architecture, testing, migration, examples README.
- `verify:exports`, `verify:clean-install`, `test:coverage`, `examples:typecheck`.
- CI: format, lint, typecheck (packages + examples), tests, coverage, build, export + clean-install checks.
- **189** unit tests passing; webhook coverage ≥90% on Core verifier surface.

## Pending

- npm publish / GitHub release (Milestone 8) — only when explicitly requested.

## Known limitations

- Webhook endpoint CRUD REST clients are not yet a dedicated resource module (management APIs exist under `/integration/webhooks/...`; verification utilities are the Milestone 6 deliverable).

## Architectural decisions

- HMAC via `node:crypto` (Node.js 20+ and Bun compatible).
- Nest webhook secrets configured under `PaystackModule` `webhook` options.
- Legacy verification defaults to the module API `secretKey` when `legacySecretKey` is omitted; disable with `webhook.enableLegacySignature: false`.
- NestJS runtime dependency on Core uses a publishable semver (`0.1.0`), not `workspace:*`.
