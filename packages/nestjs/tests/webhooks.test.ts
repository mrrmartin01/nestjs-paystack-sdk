import { type ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { createHmac } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { PaystackWebhookGuard } from '../src/guards/paystack-webhook.guard.js';
import {
  PaystackModule,
  PaystackWebhookService,
  type PaystackWebhookRequest,
} from '../src/index.js';

const SECRET = 'whsec_nestjs_test';
const API_KEY = 'sk_test_nestjs_webhook';

function sign(rawBody: string, timestamp = Math.floor(Date.now() / 1000)): string {
  const hex = createHmac('sha512', SECRET).update(`${timestamp}.`).update(rawBody).digest('hex');
  return `t=${timestamp},v1=whk_nest:${hex}`;
}

function createContext(request: PaystackWebhookRequest): ExecutionContext {
  return {
    switchToHttp: () => ({
      getRequest: <T = PaystackWebhookRequest>() => request as T,
      getResponse: () => ({}),
      getNext: () => undefined,
    }),
    getClass: () => class TestController {},
    getHandler: () => function handler() {},
    getArgs: () => [],
    getArgByIndex: () => undefined,
    switchToRpc: () => {
      throw new Error('not rpc');
    },
    switchToWs: () => {
      throw new Error('not ws');
    },
    getType: () => 'http',
  } as ExecutionContext;
}

describe('NestJS webhook integration', () => {
  it('verifies current signatures through PaystackWebhookService', async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [
        PaystackModule.forRoot({
          secretKey: API_KEY,
          webhook: {
            signingSecrets: [SECRET],
          },
        }),
      ],
    }).compile();

    const webhooks = moduleRef.get(PaystackWebhookService);
    const body = JSON.stringify({ event: 'charge.success', data: { id: 1 } });
    const result = webhooks.verifyAndParse({
      rawBody: body,
      signature: sign(body),
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.event.event).toBe('charge.success');
      expect(result.scheme).toBe('paystack-signature');
    }

    await moduleRef.close();
  });

  it('defaults legacy verification to the API secret key', async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [
        PaystackModule.forRoot({
          secretKey: API_KEY,
          webhook: {
            signingSecrets: [SECRET],
          },
        }),
      ],
    }).compile();

    const webhooks = moduleRef.get(PaystackWebhookService);
    const body = JSON.stringify({ event: 'ping', data: {} });
    const legacy = createHmac('sha512', API_KEY).update(body).digest('hex');

    const result = webhooks.verify({
      rawBody: body,
      legacySignature: legacy,
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.scheme).toBe('legacy');
    }

    await moduleRef.close();
  });

  it('disables API-key legacy fallback when enableLegacySignature is false', async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [
        PaystackModule.forRoot({
          secretKey: API_KEY,
          webhook: {
            signingSecrets: [SECRET],
            enableLegacySignature: false,
          },
        }),
      ],
    }).compile();

    const webhooks = moduleRef.get(PaystackWebhookService);
    const body = JSON.stringify({ event: 'ping', data: {} });
    const legacy = createHmac('sha512', API_KEY).update(body).digest('hex');

    const result = webhooks.verify({
      rawBody: body,
      legacySignature: legacy,
    });

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.webhookCode).toBe('missing_secret');
    }

    await moduleRef.close();
  });

  it('PaystackWebhookGuard accepts signed raw bodies and rejects invalid ones', async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [
        PaystackModule.forRoot({
          secretKey: API_KEY,
          webhook: {
            signingSecrets: [SECRET],
          },
        }),
      ],
    }).compile();

    const guard = moduleRef.get(PaystackWebhookGuard);
    const body = JSON.stringify({ event: 'transfer.success', data: { id: 2 } });
    const request: PaystackWebhookRequest = {
      rawBody: Buffer.from(body, 'utf8'),
      headers: {
        'paystack-signature': sign(body),
      },
    };

    expect(guard.canActivate(createContext(request))).toBe(true);
    expect(request.paystackEvent).toMatchObject({ event: 'transfer.success' });

    const badRequest: PaystackWebhookRequest = {
      rawBody: Buffer.from(body, 'utf8'),
      headers: {
        'paystack-signature': sign(body, 1),
      },
    };

    expect(() => guard.canActivate(createContext(badRequest))).toThrow(UnauthorizedException);

    await moduleRef.close();
  });

  it('PaystackWebhookGuard requires raw body bytes', async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [
        PaystackModule.forRoot({
          secretKey: API_KEY,
          webhook: { signingSecrets: [SECRET] },
        }),
      ],
    }).compile();

    const guard = moduleRef.get(PaystackWebhookGuard);
    expect(() =>
      guard.canActivate(
        createContext({
          body: { event: 'charge.success' },
          headers: { 'paystack-signature': 't=1,v1=whk_x:aa' },
        }),
      ),
    ).toThrow(UnauthorizedException);

    await moduleRef.close();
  });
});
