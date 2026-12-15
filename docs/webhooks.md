# Webhooks

Official reference: https://paystack.com/docs/payments/webhooks/

## Current scheme: `Paystack-Signature`

Header shape:

```text
Paystack-Signature: t=1760270400,v1=whk_3f9a1c2e:9d1b...e47a
```

- `t` — unix seconds when Paystack signed the event
- each `v1` — `whk_...:<128 lowercase hex chars>`
- HMAC-SHA512 over `t` + `.` + raw body bytes
- key = full webhook signing secret including `whsec_`
- default timestamp tolerance: **300 seconds**
- during rotation, multiple `v1` values and multiple secrets are supported
- compare with constant-time equality

## Legacy scheme: `X-Paystack-Signature` (deprecated)

HMAC-SHA512 of the raw body using the Paystack **API secret key**.
Used only when `Paystack-Signature` is absent.
If `Paystack-Signature` is present but invalid, legacy verification is **not** used.

## Standalone (Core)

```ts
import { PaystackWebhookVerifier } from '@mrrmartin01/paystack-core';

const verifier = new PaystackWebhookVerifier({
  signingSecrets: [process.env.PAYSTACK_WEBHOOK_SECRET!],
  legacySecretKey: process.env.PAYSTACK_SECRET_KEY,
});

const result = verifier.verifyAndParse({
  rawBody, // Buffer / Uint8Array / string — never re-serialized JSON
  signature: req.headers['paystack-signature'],
  legacySignature: req.headers['x-paystack-signature'],
});

if (!result.ok) {
  // result.error.webhookCode: missing_signature | malformed_signature |
  // expired_timestamp | invalid_signature | invalid_body | missing_secret
  throw result.error;
}

const event = result.event;
```

## NestJS

```ts
PaystackModule.forRoot({
  secretKey: process.env.PAYSTACK_SECRET_KEY!,
  webhook: {
    signingSecrets: [process.env.PAYSTACK_WEBHOOK_SECRET!],
    // legacySecretKey defaults to secretKey when enableLegacySignature !== false
    // enableLegacySignature: false, // disable X-Paystack-Signature / API-key fallback
  },
});
```

```ts
@Controller('webhooks/paystack')
export class PaystackWebhookController {
  @Post()
  @PaystackWebhook()
  handle(@PaystackEvent() event: PaystackWebhookEvent) {
    if (event.event === 'charge.success') {
      // application-specific processing
    }
    return { received: true };
  }
}
```

## Raw body setup

Signature verification **must** use the exact request bytes Paystack sent.

### Express

```ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { rawBody: true });
  await app.listen(3000);
}
bootstrap();
```

Or with a dedicated route:

```ts
app.use('/webhooks/paystack', express.raw({ type: 'application/json' }));
```

Ensure `express.json()` does not consume the webhook route first.

### Fastify

```ts
const app = await NestFactory.create<NestFastifyApplication>(
  AppModule,
  new FastifyAdapter(),
  { rawBody: true },
);
```

Or capture bytes in a Fastify content-type parser and assign `request.rawBody`.

The Nest guard reads `request.rawBody` (preferred) or a `Buffer`/`Uint8Array` body. It never re-serializes parsed JSON.

## Security notes

- Return `2xx` quickly; do long-running work after acknowledging.
- Handlers must be idempotent — Paystack can retry/resend.
- Webhook delivery alone does not prove your business operation completed.
- Never log raw webhook secrets.
