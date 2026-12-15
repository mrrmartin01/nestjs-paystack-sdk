import { describe, expect, it, vi } from 'vitest';
import {
  AxiosAdapter,
  type AxiosCompatibleClient,
  FetchAdapter,
  PaystackNetworkError,
  PaystackTimeoutError,
} from '../src/index.js';

describe('FetchAdapter', () => {
  it('performs a successful JSON request', async () => {
    const fetchMock = vi.fn(
      async () =>
        new Response(JSON.stringify({ status: true, message: 'OK', data: { id: 1 } }), {
          status: 200,
          headers: { 'content-type': 'application/json' },
        }),
    );

    const adapter = new FetchAdapter({ fetch: fetchMock as unknown as typeof fetch });
    const result = await adapter.request<{ status: boolean }>({
      method: 'GET',
      url: 'https://api.paystack.co/customer',
      query: { page: 1 },
      headers: { Accept: 'application/json' },
    });

    expect(fetchMock).toHaveBeenCalledOnce();
    const [calledUrl, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(calledUrl).toBe('https://api.paystack.co/customer?page=1');
    expect(init.method).toBe('GET');
    expect(result.status).toBe(200);
    expect(result.data).toEqual({ status: true, message: 'OK', data: { id: 1 } });
  });

  it('maps network failures to PaystackNetworkError', async () => {
    const adapter = new FetchAdapter({
      fetch: (async () => {
        throw new TypeError('fetch failed');
      }) as unknown as typeof fetch,
    });

    await expect(
      adapter.request({ method: 'GET', url: 'https://api.paystack.co/customer' }),
    ).rejects.toBeInstanceOf(PaystackNetworkError);
  });

  it('maps timeout aborts to PaystackTimeoutError', async () => {
    const adapter = new FetchAdapter({
      fetch: (async (_url, init) => {
        await new Promise<void>((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () => {
            reject(init.signal?.reason ?? new DOMException('Aborted', 'AbortError'));
          });
        });
        return new Response();
      }) as unknown as typeof fetch,
    });

    await expect(
      adapter.request({
        method: 'GET',
        url: 'https://api.paystack.co/customer',
        timeout: 10,
      }),
    ).rejects.toBeInstanceOf(PaystackTimeoutError);
  });
});

describe('AxiosAdapter', () => {
  it('delegates to an axios-compatible client and normalizes headers', async () => {
    const client: AxiosCompatibleClient = {
      async request(config) {
        expect(config.url).toBe('https://api.paystack.co/customer?page=1');
        expect(config.method).toBe('GET');
        expect(config.validateStatus?.(500)).toBe(true);
        return {
          status: 200,
          headers: { 'content-type': 'application/json' },
          data: { status: true, message: 'OK', data: [] },
        };
      },
    };

    const adapter = new AxiosAdapter(client);
    const result = await adapter.request({
      method: 'GET',
      url: 'https://api.paystack.co/customer',
      query: { page: 1 },
    });

    expect(result.status).toBe(200);
    expect(result.headers.get('content-type')).toBe('application/json');
  });

  it('maps axios timeout codes to PaystackTimeoutError', async () => {
    const client: AxiosCompatibleClient = {
      async request() {
        const error = Object.assign(new Error('timeout of 1000ms exceeded'), {
          code: 'ECONNABORTED',
        });
        throw error;
      },
    };

    const adapter = new AxiosAdapter(client);
    await expect(
      adapter.request({ method: 'GET', url: 'https://api.paystack.co/customer' }),
    ).rejects.toBeInstanceOf(PaystackTimeoutError);
  });

  it('does not leak Authorization headers through error.cause', async () => {
    const secret = 'sk_test_axios_should_not_leak';
    const client: AxiosCompatibleClient = {
      async request() {
        const error = Object.assign(new Error('socket hang up'), {
          code: 'ECONNRESET',
          config: {
            headers: {
              Authorization: `Bearer ${secret}`,
            },
          },
        });
        throw error;
      },
    };

    const adapter = new AxiosAdapter(client);
    const rejection = await adapter
      .request({ method: 'GET', url: 'https://api.paystack.co/customer' })
      .then(
        () => null,
        (error: unknown) => error,
      );

    expect(rejection).toBeInstanceOf(PaystackNetworkError);
    const serialized = JSON.stringify(rejection, Object.getOwnPropertyNames(rejection as object));
    expect(serialized).not.toContain(secret);
    expect(serialized).not.toContain('Authorization');
    if (rejection instanceof PaystackNetworkError) {
      expect(rejection.cause).toBeInstanceOf(Error);
      expect(JSON.stringify(rejection.cause)).not.toContain(secret);
    }
  });
});
