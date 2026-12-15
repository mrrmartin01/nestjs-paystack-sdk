# Standalone TypeScript example

Uses `@mrrmartin01/paystack-core` without NestJS.

```bash
# from repo root
bun install
bun run --filter @examples/standalone-typescript typecheck
PAYSTACK_SECRET_KEY=sk_test_... bun run --filter @examples/standalone-typescript start
```
