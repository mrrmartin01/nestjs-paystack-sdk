# NestJS async config example

Uses `PaystackModule.forRootAsync()` with `@nestjs/config`.

```bash
bun install
bun run --filter @examples/nestjs-async-config typecheck
PAYSTACK_SECRET_KEY=sk_test_... bun run --filter @examples/nestjs-async-config start
```
