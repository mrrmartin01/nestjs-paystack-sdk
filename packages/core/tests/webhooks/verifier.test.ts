import { createHmac } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { PaystackWebhookVerificationError, PaystackWebhookVerifier } from '../../src/index.js';

const SECRET = 'whsec_test_secret_value';
const LEGACY_KEY = 'sk_test_legacy_secret';
const NOW = 1_760_270_400;

function signCurrent(rawBody: string, secret = SECRET, timestamp = NOW): string {
  const hex = createHmac('sha512', secret).update(`${timestamp}.`).update(rawBody).digest('hex');
  return `t=${timestamp},v1=whk_testkey:${hex}`;
}

function signLegacy(rawBody: string, secret = LEGACY_KEY): string {
  return createHmac('sha512', secret).update(rawBody).digest('hex');
}

describe('PaystackWebhookVerifier', () => {
  const body = JSON.stringify({
    event: 'charge.success',
    data: { reference: 'ref_1', amount: 1000 },
  });

  it('accepts a valid Paystack-Signature', () => {
    const verifier = new PaystackWebhookVerifier({
      signingSecrets: [SECRET],
      now: () => NOW,
    });

    const result = verifier.verifyAndParse({
      rawBody: body,
      signature: signCurrent(body),
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.scheme).toBe('paystack-signature');
      expect(result.keyId).toBe('whk_testkey');
      expect(result.event.event).toBe('charge.success');
    }
  });

  it('supports secret rotation across multiple secrets and v1 entries', () => {
    const oldSecret = 'whsec_old';
    const newSecret = 'whsec_new';
    const oldHex = createHmac('sha512', oldSecret).update(`${NOW}.`).update(body).digest('hex');
    const newHex = createHmac('sha512', newSecret).update(`${NOW}.`).update(body).digest('hex');
    const header = `t=${NOW},v1=whk_old:${oldHex},v1=whk_new:${newHex}`;

    const verifier = new PaystackWebhookVerifier({
      signingSecrets: [newSecret],
      now: () => NOW,
    });

    const result = verifier.verify({ rawBody: body, signature: header });
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.keyId).toBe('whk_new');
    }
  });

  it('rejects expired timestamps', () => {
    const verifier = new PaystackWebhookVerifier({
      signingSecrets: [SECRET],
      toleranceSeconds: 300,
      now: () => NOW + 301,
    });

    const result = verifier.verify({
      rawBody: body,
      signature: signCurrent(body),
    });

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.webhookCode).toBe('expired_timestamp');
    }
  });

  it('rejects invalid signatures', () => {
    const verifier = new PaystackWebhookVerifier({
      signingSecrets: [SECRET],
      now: () => NOW,
    });

    const result = verifier.verify({
      rawBody: body,
      signature: `t=${NOW},v1=whk_testkey:${'a'.repeat(128)}`,
    });

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.webhookCode).toBe('invalid_signature');
    }
  });

  it('rejects malformed Paystack-Signature headers', () => {
    const verifier = new PaystackWebhookVerifier({
      signingSecrets: [SECRET],
      now: () => NOW,
    });

    const result = verifier.verify({
      rawBody: body,
      signature: 'not-a-valid-header',
    });

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.webhookCode).toBe('malformed_signature');
    }
  });

  it('verifies legacy X-Paystack-Signature when current header is absent', () => {
    const verifier = new PaystackWebhookVerifier({
      signingSecrets: [SECRET],
      legacySecretKey: LEGACY_KEY,
      now: () => NOW,
    });

    const result = verifier.verify({
      rawBody: body,
      legacySignature: signLegacy(body),
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.scheme).toBe('legacy');
    }
  });

  it('does not fall back to legacy when Paystack-Signature is present but invalid', () => {
    const verifier = new PaystackWebhookVerifier({
      signingSecrets: [SECRET],
      legacySecretKey: LEGACY_KEY,
      now: () => NOW,
    });

    const result = verifier.verify({
      rawBody: body,
      signature: `t=${NOW},v1=whk_testkey:${'b'.repeat(128)}`,
      legacySignature: signLegacy(body),
    });

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.webhookCode).toBe('invalid_signature');
    }
  });

  it('verifyOrThrow returns the event or throws', () => {
    const verifier = new PaystackWebhookVerifier({
      signingSecrets: [SECRET],
      now: () => NOW,
    });

    const event = verifier.verifyOrThrow({
      rawBody: body,
      signature: signCurrent(body),
    });
    expect(event.event).toBe('charge.success');

    expect(() =>
      verifier.verifyOrThrow({
        rawBody: body,
        signature: 't=1,v1=whk_x:deadbeef',
      }),
    ).toThrow(PaystackWebhookVerificationError);
  });

  it('requires at least one secret at construction', () => {
    expect(() => new PaystackWebhookVerifier({})).toThrow(PaystackWebhookVerificationError);
  });

  it('accepts Buffer and Uint8Array raw bodies', () => {
    const verifier = new PaystackWebhookVerifier({
      signingSecrets: [SECRET],
      now: () => NOW,
    });
    const asBuffer = Buffer.from(body, 'utf8');
    const asBytes = new Uint8Array(asBuffer);

    expect(
      verifier.verify({
        rawBody: asBuffer,
        signature: signCurrent(body),
      }).ok,
    ).toBe(true);
    expect(
      verifier.verify({
        rawBody: asBytes,
        signature: signCurrent(body),
      }).ok,
    ).toBe(true);
  });

  it('rejects missing signatures and blank headers', () => {
    const verifier = new PaystackWebhookVerifier({
      signingSecrets: [SECRET],
      now: () => NOW,
    });

    const missing = verifier.verify({ rawBody: body });
    expect(missing.ok).toBe(false);
    if (!missing.ok) {
      expect(missing.error.webhookCode).toBe('missing_signature');
    }

    const blank = verifier.verify({ rawBody: body, signature: '   ' });
    expect(blank.ok).toBe(false);
    if (!blank.ok) {
      expect(blank.error.webhookCode).toBe('missing_signature');
    }
  });

  it('rejects current signature when only legacy secret is configured', () => {
    const verifier = new PaystackWebhookVerifier({
      legacySecretKey: LEGACY_KEY,
      now: () => NOW,
    });

    const result = verifier.verify({
      rawBody: body,
      signature: signCurrent(body),
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.webhookCode).toBe('missing_secret');
    }
  });

  it('verifyAndParse rejects non-object and invalid JSON bodies after verify', () => {
    const verifier = new PaystackWebhookVerifier({
      signingSecrets: [SECRET],
      now: () => NOW,
    });

    const arrayBody = '[]';
    const arrayResult = verifier.verifyAndParse({
      rawBody: arrayBody,
      signature: signCurrent(arrayBody),
    });
    expect(arrayResult.ok).toBe(false);
    if (!arrayResult.ok) {
      expect(arrayResult.error.webhookCode).toBe('invalid_body');
    }

    const noEvent = JSON.stringify({ data: {} });
    const noEventResult = verifier.verifyAndParse({
      rawBody: noEvent,
      signature: signCurrent(noEvent),
    });
    expect(noEventResult.ok).toBe(false);
    if (!noEventResult.ok) {
      expect(noEventResult.error.webhookCode).toBe('invalid_body');
    }

    const invalidJson = '{not-json';
    const invalidJsonResult = verifier.verifyAndParse({
      rawBody: invalidJson,
      signature: signCurrent(invalidJson),
    });
    expect(invalidJsonResult.ok).toBe(false);
    if (!invalidJsonResult.ok) {
      expect(invalidJsonResult.error.webhookCode).toBe('invalid_body');
    }
  });
});

describe('webhook crypto helpers', () => {
  it('compares digests in constant time and rejects bad hex', async () => {
    const { hmacSha512, safeEqual, safeEqualHex } = await import('../../src/webhooks/crypto.js');
    const digest = hmacSha512('secret', ['a', 'b']);
    expect(safeEqual(digest, Buffer.from(digest))).toBe(true);
    expect(safeEqual(digest, Buffer.alloc(digest.length + 1))).toBe(false);
    expect(safeEqualHex(digest, digest.toString('hex'))).toBe(true);
    expect(safeEqualHex(digest, 'zz')).toBe(false);
    expect(safeEqualHex(digest, 'ab')).toBe(false);
  });
});
