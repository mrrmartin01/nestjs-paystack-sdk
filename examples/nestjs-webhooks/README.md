# NestJS webhooks example

Demonstrates `@PaystackWebhook()` + `@PaystackEvent()` with Nest `rawBody: true`.

```bash
bun install
bun run --filter @examples/nestjs-webhooks typecheck
PAYSTACK_SECRET_KEY=sk_test_... PAYSTACK_WEBHOOK_SECRET=whsec_... \
  bun run --filter @examples/nestjs-webhooks start
```

Send signed POSTs to `/webhooks/paystack`. See [`docs/webhooks.md`](../../docs/webhooks.md).
