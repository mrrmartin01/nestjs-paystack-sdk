# `@mrrmartin01/nestjs-paystack`

Native NestJS integration for `@mrrmartin01/paystack-core`.

## Install

```bash
bun add @mrrmartin01/nestjs-paystack
```

## Synchronous setup

```ts
import { Module } from '@nestjs/common';
import { PaystackModule } from '@mrrmartin01/nestjs-paystack';

@Module({
  imports: [
    PaystackModule.forRoot({
      secretKey: process.env.PAYSTACK_SECRET_KEY!,
      timeout: 10_000,
      isGlobal: true,
    }),
  ],
})
export class AppModule {}
```

## Asynchronous setup

```ts
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PaystackModule } from '@mrrmartin01/nestjs-paystack';

@Module({
  imports: [
    ConfigModule.forRoot(),
    PaystackModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secretKey: config.getOrThrow<string>('PAYSTACK_SECRET_KEY'),
        timeout: 10_000,
      }),
    }),
  ],
})
export class AppModule {}
```

## Usage

```ts
import { Injectable } from '@nestjs/common';
import { PaystackService } from '@mrrmartin01/nestjs-paystack';

@Injectable()
export class PaymentsService {
  constructor(private readonly paystack: PaystackService) {}

  initialize(email: string, amount: number) {
    return this.paystack.transaction.initialize({ email, amount });
  }
}
```

Injection tokens: `PAYSTACK_OPTIONS`, `PAYSTACK_CLIENT`, `PAYSTACK_HTTP_ADAPTER`, `PAYSTACK_WEBHOOK_VERIFIER`.

## Webhooks

```ts
PaystackModule.forRoot({
  secretKey: process.env.PAYSTACK_SECRET_KEY!,
  webhook: {
    signingSecrets: [process.env.PAYSTACK_WEBHOOK_SECRET!],
    // Optional: disable deprecated X-Paystack-Signature (API secretKey) fallback
    // enableLegacySignature: false,
  },
});
```

```ts
@Controller('webhooks/paystack')
export class PaystackWebhookController {
  @Post()
  @PaystackWebhook()
  handle(@PaystackEvent() event: PaystackWebhookEvent) {
    return { received: true, event: event.event };
  }
}
```

Enable Nest `rawBody: true` (or equivalent Fastify raw-body capture). Details: [`docs/webhooks.md`](../../docs/webhooks.md).

Examples: [`examples/nestjs-basic`](../../examples/nestjs-basic), [`examples/nestjs-async-config`](../../examples/nestjs-async-config), [`examples/nestjs-webhooks`](../../examples/nestjs-webhooks).
