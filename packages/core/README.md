# `@mrrmartin01/paystack-core`

Independent Paystack REST API SDK for Node.js and Bun.

## Install

```bash
bun add @mrrmartin01/paystack-core
```

## Quick start

```ts
import { PaystackClient } from '@mrrmartin01/paystack-core';

const paystack = new PaystackClient({
  secretKey: process.env.PAYSTACK_SECRET_KEY!,
});

const init = await paystack.transaction.initialize({
  email: 'customer@example.com',
  amount: 50000,
  currency: 'GHS',
});

const plan = await paystack.plan.create({
  name: 'Monthly',
  amount: 500000,
  interval: 'monthly',
});
```

## Resources

`transaction`, `customer`, `charge`, `refund`, `transferRecipient`, `transfer`, `split`, `subaccount`, `plan`, `subscription`, `product`, `page`, `paymentRequest`, `settlement`, `transferControl`, `bulkCharge`, `integration`, `dispute`, `verification`, `miscellaneous`, `dedicatedVirtualAccount`, `terminal`, `virtualTerminal`, `applePay`, `directDebit`, `order`, `storefront`, `preauthorization`

Coverage: [`docs/api-coverage.md`](../../docs/api-coverage.md).

## Webhooks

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

See [`docs/webhooks.md`](../../docs/webhooks.md). Examples: [`examples/standalone-typescript`](../../examples/standalone-typescript).
