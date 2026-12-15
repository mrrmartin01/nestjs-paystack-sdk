import { PaystackNetworkError, PaystackTimeoutError } from '../../errors/index.js';
import type { HttpAdapter } from '../interfaces/http-adapter.js';
import type { HttpRequest } from '../interfaces/http-request.js';
import type { HttpResponse } from '../interfaces/http-response.js';
import { appendQuery } from '../query-serializer.js';

/**
 * Minimal axios-compatible client surface.
 * Pass an `axios` instance or `axios.create()` result — axios is not a Core runtime dependency.
 */
export interface AxiosCompatibleClient {
  request<T = unknown>(config: {
    url: string;
    method?: string;
    headers?: Record<string, string>;
    data?: unknown;
    timeout?: number;
    signal?: AbortSignal;
    transitional?: { clarifyTimeoutError?: boolean };
    validateStatus?: (status: number) => boolean;
  }): Promise<{
    status: number;
    headers: Record<string, unknown> | Headers;
    data: T;
  }>;
}

/**
 * Optional HTTP adapter that delegates to a caller-provided Axios-compatible client.
 *
 * @example
 * ```ts
 * import axios from 'axios';
 * import { AxiosAdapter, PaystackClient } from '@mrrmartin01/paystack-core';
 *
 * const client = new PaystackClient({
 *   secretKey: process.env.PAYSTACK_SECRET_KEY!,
 *   adapter: new AxiosAdapter(axios),
 * });
 * ```
 */
export class AxiosAdapter implements HttpAdapter {
  constructor(private readonly client: AxiosCompatibleClient) {}

  async request<T>(request: HttpRequest): Promise<HttpResponse<T>> {
    const url = appendQuery(request.url, request.query);

    try {
      const response = await this.client.request<T>({
        url,
        method: request.method,
        transitional: { clarifyTimeoutError: true },
        // Executor owns HTTP status → error mapping.
        validateStatus: () => true,
        ...(request.headers !== undefined ? { headers: request.headers } : {}),
        ...(request.body !== undefined ? { data: request.body } : {}),
        ...(request.timeout !== undefined ? { timeout: request.timeout } : {}),
        ...(request.signal !== undefined ? { signal: request.signal } : {}),
      });

      return {
        status: response.status,
        headers: toHeaders(response.headers),
        data: response.data,
      };
    } catch (error) {
      throw mapAxiosError(error);
    }
  }
}

function toHeaders(headers: Record<string, unknown> | Headers): Headers {
  if (headers instanceof Headers) {
    return headers;
  }

  const result = new Headers();
  for (const [key, value] of Object.entries(headers)) {
    if (value === undefined || value === null) {
      continue;
    }
    if (Array.isArray(value)) {
      for (const item of value) {
        result.append(key, String(item));
      }
      continue;
    }
    result.set(key, String(value));
  }
  return result;
}

function mapAxiosError(error: unknown): Error {
  if (error instanceof PaystackNetworkError || error instanceof PaystackTimeoutError) {
    return error;
  }

  // Never attach the raw Axios error: `error.config.headers.Authorization` often holds the secret.
  const cause = sanitizeAxiosCause(error);

  if (isAxiosTimeout(error)) {
    return new PaystackTimeoutError('Request timed out', { cause });
  }

  if (isAbortError(error)) {
    return new PaystackTimeoutError('Request was aborted', { cause });
  }

  const message = error instanceof Error ? error.message : 'Network request failed';
  return new PaystackNetworkError(message, { cause });
}

/**
 * Keeps timeout/network diagnostics without leaking request headers or bodies.
 */
function sanitizeAxiosCause(error: unknown): Error {
  const message = error instanceof Error ? error.message : 'Network request failed';
  const sanitized = new Error(message);
  sanitized.name = error instanceof Error ? error.name : 'Error';

  if (error && typeof error === 'object' && 'code' in error && error.code != null) {
    Object.assign(sanitized, { code: error.code });
  }

  return sanitized;
}

function isAxiosTimeout(error: unknown): boolean {
  if (!error || typeof error !== 'object') {
    return false;
  }
  if ('code' in error && error.code === 'ECONNABORTED') {
    return true;
  }
  if ('code' in error && error.code === 'ETIMEDOUT') {
    return true;
  }
  if ('message' in error && typeof error.message === 'string') {
    return error.message.toLowerCase().includes('timeout');
  }
  return false;
}

function isAbortError(error: unknown): boolean {
  if (!error || typeof error !== 'object') {
    return false;
  }
  const name = 'name' in error ? String(error.name) : '';
  return name === 'AbortError' || name === 'CanceledError' || name === 'TimeoutError';
}
