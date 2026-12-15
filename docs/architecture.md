# Architecture

## Package boundaries

- `@mrrmartin01/paystack-core` — HTTP pipeline, resources, errors, webhooks. **No NestJS imports.**
- `@mrrmartin01/nestjs-paystack` — `PaystackModule.forRoot` / `forRootAsync`, DI tokens, `PaystackService`, webhook guard/decorators. Depends on Core only.

```text
Application
  ├── @mrrmartin01/nestjs-paystack   (optional Nest layer)
  └── @mrrmartin01/paystack-core
        ├── PaystackClient + resources
        ├── RequestExecutor + HttpAdapter
        ├── errors / redaction
        └── PaystackWebhookVerifier
```

## Core HTTP pipeline

```text
PaystackClient
  └── RequestExecutor
        ├── URL + query serialization
        ├── Bearer auth + headers
        ├── timeout / AbortSignal
        ├── HttpAdapter (Fetch | Axios | custom)
        └── response parse + error normalization
```

Resource clients share one `RequestExecutor` and must not perform their own authentication or low-level HTTP handling.

## Adapters

Adapters understand HTTP only. Paystack authentication and envelope handling live in `RequestExecutor`. Default transport is `fetch`; `AxiosAdapter` is optional.

## Webhooks

Verification is Core-owned (`PaystackWebhookVerifier`). NestJS wraps it with raw-body helpers, a guard, and parameter decorators. See [`webhooks.md`](./webhooks.md).

## Examples

Runnable samples live under `examples/` and are workspace members typechecked via `bun run examples:typecheck`.
