import { describe, expect, it } from 'vitest';
import {
  DEFAULT_BASE_URL,
  DEFAULT_TIMEOUT_MS,
  PaystackClient,
  PaystackValidationError,
  resolvePaystackOptions,
} from '../src/index.js';
import { MockAdapter } from './helpers/mock-adapter.js';

describe('resolvePaystackOptions', () => {
  it('applies defaults', () => {
    const resolved = resolvePaystackOptions({ secretKey: 'sk_test_abc' });
    expect(resolved.baseUrl).toBe(DEFAULT_BASE_URL);
    expect(resolved.timeout).toBe(DEFAULT_TIMEOUT_MS);
    expect(resolved.allowInsecureHttp).toBe(false);
    expect(resolved.secretKey).toBe('sk_test_abc');
  });

  it('rejects missing secret key', () => {
    expect(() => resolvePaystackOptions({ secretKey: '  ' })).toThrow(PaystackValidationError);
  });

  it('rejects http baseUrl without allowInsecureHttp', () => {
    expect(() =>
      resolvePaystackOptions({
        secretKey: 'sk_test_abc',
        baseUrl: 'http://localhost:4010',
      }),
    ).toThrow(/HTTPS/);
  });

  it('allows http baseUrl with explicit opt-in', () => {
    const resolved = resolvePaystackOptions({
      secretKey: 'sk_test_abc',
      baseUrl: 'http://localhost:4010/',
      allowInsecureHttp: true,
    });
    expect(resolved.baseUrl).toBe('http://localhost:4010');
  });

  it('rejects custom Authorization headers', () => {
    expect(() =>
      resolvePaystackOptions({
        secretKey: 'sk_test_abc',
        headers: { Authorization: 'Bearer other' },
      }),
    ).toThrow(PaystackValidationError);
  });

  it('rejects non-positive timeout', () => {
    expect(() =>
      resolvePaystackOptions({
        secretKey: 'sk_test_abc',
        timeout: 0,
      }),
    ).toThrow(PaystackValidationError);
  });
});

describe('PaystackClient config safety', () => {
  it('redacts secretKey from getConfig and toJSON', () => {
    const client = new PaystackClient({
      secretKey: 'sk_test_super_secret',
      adapter: new MockAdapter(),
    });

    expect(client.getConfig().secretKey).toBe('[REDACTED]');
    expect(JSON.stringify(client)).not.toContain('sk_test_super_secret');
  });
});
