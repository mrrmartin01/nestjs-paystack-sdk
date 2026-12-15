# NestJS Paystack SDK

Production-oriented Paystack SDK with an independent TypeScript core and first-class NestJS integration.

| Package | Description |
| --- | --- |
| [`@mrrmartin01/paystack-core`](packages/core) | Standalone Paystack HTTP client, resources, errors, and webhook utilities |
| [`@mrrmartin01/nestjs-paystack`](packages/nestjs) | NestJS dynamic module, DI providers, and webhook integration |

**Status:** Milestone 7 (QA / examples) complete. Release is next when requested. See [`IMPLEMENTATION_STATUS.md`](IMPLEMENTATION_STATUS.md).

### Core quick start

```ts
import { PaystackClient } from '@mrrmartin01/paystack-core';

const paystack = new PaystackClient({
  secretKey: process.env.PAYSTACK_SECRET_KEY!,
});

const result = await paystack.transaction.initialize({
  email: 'customer@example.com',
  amount: 50000,
  currency: 'GHS',
});

console.log(result.data.authorization_url);
```

Available resources include `transaction`, `customer`, `charge`, `refund`, `transferRecipient`, `transfer`, `split`, `subaccount`, `plan`, `subscription`, `product`, `page`, `paymentRequest`, `settlement`, `transferControl`, `bulkCharge`, `integration`, `dispute`, `verification`, `miscellaneous`, `dedicatedVirtualAccount`, `terminal`, `virtualTerminal`, `applePay`, `directDebit`, `order`, `storefront`, and `preauthorization`. Full matrix: [`docs/api-coverage.md`](docs/api-coverage.md).

### NestJS quick start

```ts
import { Module } from '@nestjs/common';
import { PaystackModule, PaystackService } from '@mrrmartin01/nestjs-paystack';

@Module({
  imports: [
    PaystackModule.forRoot({
      secretKey: process.env.PAYSTACK_SECRET_KEY!,
      isGlobal: true,
    }),
  ],
})
export class AppModule {}

// Inject PaystackService and call paystack.transaction.initialize(...)
```

### Webhooks

```ts
import { PaystackWebhookVerifier } from '@mrrmartin01/paystack-core';

const verifier = new PaystackWebhookVerifier({
  signingSecrets: [process.env.PAYSTACK_WEBHOOK_SECRET!],
});

const event = verifier.verifyOrThrow({
  rawBody,
  signature: headers['paystack-signature'],
});
```

NestJS: `@PaystackWebhook()` + `@PaystackEvent()`. Raw-body setup: [`docs/webhooks.md`](docs/webhooks.md).

## Requirements

- Node.js `>=20` or Bun `>=1.1`
- Package manager: Bun (workspaces)

## Installation (when published)

NestJS applications:

```bash
bun add @mrrmartin01/nestjs-paystack
```

Standalone TypeScript applications:

```bash
bun add @mrrmartin01/paystack-core
```

## Development

```bash
bun install
bun run typecheck
bun run examples:typecheck
bun run lint
bun run test
bun run test:coverage
bun run build
bun run verify:exports
```

Examples: [`examples/`](examples/).

## Documentation

- [Architecture](docs/architecture.md)
- [API coverage](docs/api-coverage.md)
- [Configuration](docs/configuration.md)
- [HTTP transports](docs/http-transports.md)
- [Webhooks](docs/webhooks.md)
- [Errors](docs/errors.md)
- [Testing](docs/testing.md)
- [Security](docs/security.md)
- [Migration](docs/migration.md)

## License

[MIT](LICENSE)
