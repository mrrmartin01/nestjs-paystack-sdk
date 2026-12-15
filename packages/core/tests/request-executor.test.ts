import { describe, expect, it } from 'vitest';
import {
  PaystackApiError,
  PaystackAuthenticationError,
  PaystackClient,
  PaystackRateLimitError,
  PaystackResponseError,
  PaystackValidationError,
} from '../src/index.js';
import { MockAdapter } from './helpers/mock-adapter.js';

const secret = 'sk_test_executor_secret';

function createClient(adapter: MockAdapter): PaystackClient {
  return new PaystackClient({ secretKey: secret, adapter });
}

describe('RequestExecutor', () => {
  it('injects Bearer auth, Accept, and Content-Type', async () => {
    const adapter = new MockAdapter();
    const client = createClient(adapter);

    await client.request({
      method: 'POST',
      path: '/transaction/initialize',
      body: { email: 'a@b.com', amount: 100 },
    });

    const headers = adapter.calls[0]?.request.headers ?? {};
    expect(headers['Authorization']).toBe(`Bearer ${secret}`);
    expect(headers['Accept']).toBe('application/json');
    expect(headers['Content-Type']).toBe('application/json');
    expect(adapter.calls[0]?.request.url).toBe('https://api.paystack.co/transaction/initialize');
  });

  it('serializes query parameters into the URL', async () => {
    const adapter = new MockAdapter();
    const client = createClient(adapter);

    await client.request({
      method: 'GET',
      path: '/transaction',
      query: { page: 2, perPage: 50 },
    });

    expect(adapter.calls[0]?.request.url).toBe(
      'https://api.paystack.co/transaction?page=2&perPage=50',
    );
  });

  it('returns the Paystack response envelope on success', async () => {
    const adapter = new MockAdapter(() => ({
      status: 200,
      headers: new Headers({ 'content-type': 'application/json' }),
      data: {
        status: true,
        message: 'Authorization URL created',
        data: { reference: 'ref_1' },
      },
    }));
    const client = createClient(adapter);

    const result = await client.request<{ reference: string }>({
      method: 'POST',
      path: '/transaction/initialize',
      body: { email: 'a@b.com', amount: 100 },
    });

    expect(result.status).toBe(true);
    expect(result.data.reference).toBe('ref_1');
  });

  it('maps 401 to PaystackAuthenticationError without leaking secrets', async () => {
    const adapter = new MockAdapter(() => ({
      status: 401,
      headers: new Headers(),
      data: { status: false, message: `Invalid key ${secret}` },
    }));
    const client = createClient(adapter);

    await expect(client.request({ method: 'GET', path: '/transaction' })).rejects.toBeInstanceOf(
      PaystackAuthenticationError,
    );

    try {
      await client.request({ method: 'GET', path: '/transaction' });
    } catch (error) {
      expect(String(error)).not.toContain(secret);
    }
  });

  it('maps 429 to PaystackRateLimitError with retryAfterMs', async () => {
    const adapter = new MockAdapter(() => ({
      status: 429,
      headers: new Headers({ 'retry-after': '2' }),
      data: { status: false, message: 'Too many requests' },
    }));
    const client = createClient(adapter);

    try {
      await client.request({ method: 'GET', path: '/transaction' });
      expect.fail('expected rate limit error');
    } catch (error) {
      expect(error).toBeInstanceOf(PaystackRateLimitError);
      expect((error as PaystackRateLimitError).retryAfterMs).toBe(2000);
    }
  });

  it('maps 400 to PaystackValidationError', async () => {
    const adapter = new MockAdapter(() => ({
      status: 400,
      headers: new Headers(),
      data: { status: false, message: 'email is required' },
    }));
    const client = createClient(adapter);

    await expect(
      client.request({ method: 'POST', path: '/transaction/initialize', body: {} }),
    ).rejects.toBeInstanceOf(PaystackValidationError);
  });

  it('maps status:false envelopes to PaystackApiError', async () => {
    const adapter = new MockAdapter(() => ({
      status: 200,
      headers: new Headers(),
      data: { status: false, message: 'Declined', data: null },
    }));
    const client = createClient(adapter);

    await expect(client.request({ method: 'GET', path: '/transaction/x' })).rejects.toBeInstanceOf(
      PaystackApiError,
    );
  });

  it('maps unexpected shapes to PaystackResponseError', async () => {
    const adapter = new MockAdapter(() => ({
      status: 200,
      headers: new Headers(),
      data: { ok: true },
    }));
    const client = createClient(adapter);

    await expect(client.request({ method: 'GET', path: '/transaction' })).rejects.toBeInstanceOf(
      PaystackResponseError,
    );
  });

  it('rejects relative paths that do not start with /', async () => {
    const adapter = new MockAdapter();
    const client = createClient(adapter);

    await expect(client.request({ method: 'GET', path: 'transaction' })).rejects.toBeInstanceOf(
      PaystackValidationError,
    );
  });
});
