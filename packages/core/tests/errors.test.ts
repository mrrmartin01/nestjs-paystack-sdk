import { describe, expect, it } from 'vitest';
import { PaystackApiError, PaystackError } from '../src/index.js';

describe('PaystackError', () => {
  it('redacts secret material from message and details', () => {
    const secret = 'sk_test_should_not_leak';
    const error = new PaystackApiError(`failed for ${secret}`, {
      statusCode: 400,
      details: {
        Authorization: `Bearer ${secret}`,
        nested: { secretKey: secret, ok: true },
      },
      secretKey: secret,
    });

    expect(error.message).not.toContain(secret);
    expect(error.message).toContain('[REDACTED]');
    expect(JSON.stringify(error.toJSON())).not.toContain(secret);
    expect(error).toBeInstanceOf(PaystackError);
  });
});
