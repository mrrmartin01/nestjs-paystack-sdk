# Testing

Unit and integration-style tests run with Vitest from the repository root.

```bash
bun run test
bun run test:coverage
```

## Layout

| Area | Location |
| --- | --- |
| Core | `packages/core/tests/**` |
| NestJS | `packages/nestjs/tests/**` |

Coverage focuses on shared Core infrastructure (HTTP, config, errors, webhooks) and NestJS integration code. Resource clients are smoke/unit tested; they do not require live Paystack credentials.

## Examples

Example apps are typechecked in CI:

```bash
bun run examples:typecheck
```

## Clean install

Packs both packages and imports them in a temporary consumer project (no npm publish):

```bash
bun run verify:clean-install
```

## Export verification

After `bun run build`:

```bash
bun run verify:exports
```
