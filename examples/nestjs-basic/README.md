# NestJS basic example

Synchronous `PaystackModule.forRoot()` registration.

```bash
bun install
bun run --filter @examples/nestjs-basic typecheck
PAYSTACK_SECRET_KEY=sk_test_... bun run --filter @examples/nestjs-basic start
```

- `GET /payments/health`
- `GET /payments/initialize-demo?email=you@example.com` (requires secret key)
