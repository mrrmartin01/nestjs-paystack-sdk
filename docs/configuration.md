# Configuration

## Core (`PaystackOptions`)

| Option | Required | Default | Description |
| --- | --- | --- | --- |
| `secretKey` | yes | — | Paystack secret key. Never logged or serialized by the SDK. |
| `baseUrl` | no | `https://api.paystack.co` | Absolute API base URL. |
| `timeout` | no | `30000` | Request timeout in milliseconds. |
| `adapter` | no | `FetchAdapter` | Pluggable HTTP transport. |
| `headers` | no | `{}` | Extra headers on every request. Cannot set `Authorization`. |
| `allowInsecureHttp` | no | `false` | Permit `http://` base URLs for local testing only. |

```ts
import { PaystackClient } from '@mrrmartin01/paystack-core';

const paystack = new PaystackClient({
  secretKey: process.env.PAYSTACK_SECRET_KEY!,
  timeout: 10_000,
});
```

## HTTPS policy

Production destinations must use HTTPS. Non-HTTPS base URLs require an explicit
`allowInsecureHttp: true` opt-in and are intended for local testing only.

## NestJS configuration

```ts
PaystackModule.forRoot({
  secretKey: process.env.PAYSTACK_SECRET_KEY!,
  timeout: 10_000,
  isGlobal: true,
});

PaystackModule.forRootAsync({
  imports: [ConfigModule],
  inject: [ConfigService],
  useFactory: (config: ConfigService) => ({
    secretKey: config.getOrThrow<string>('PAYSTACK_SECRET_KEY'),
  }),
});
```

Also supported: `useClass` and `useExisting` implementing `PaystackOptionsFactory`.

Inject `PaystackService`, or tokens `PAYSTACK_CLIENT` / `PAYSTACK_OPTIONS` / `PAYSTACK_HTTP_ADAPTER`.

### Webhook options (`webhook`)

| Option | Default | Description |
| --- | --- | --- |
| `signingSecrets` | `[]` | Current `Paystack-Signature` secrets (`whsec_...`). |
| `legacySecretKey` | module `secretKey` when legacy enabled | Secret for deprecated `X-Paystack-Signature`. |
| `enableLegacySignature` | `true` | Set `false` to disable API-key legacy fallback (explicit `legacySecretKey` still works). |
| `toleranceSeconds` | `300` | Max age for current-scheme timestamps. |
