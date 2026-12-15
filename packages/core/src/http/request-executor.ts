import type { ResolvedPaystackOptions } from '../config/options.js';
import {
  PaystackApiError,
  PaystackAuthenticationError,
  PaystackNetworkError,
  PaystackRateLimitError,
  PaystackResponseError,
  PaystackTimeoutError,
  PaystackValidationError,
} from '../errors/index.js';
import type { PaystackResponse } from '../types/response.js';
import type { HttpRequest } from './interfaces/http-request.js';
import { appendQuery } from './query-serializer.js';
import type { PaystackRequestInit } from './request.js';
import { isPaystackResponseEnvelope } from './response.js';

/**
 * Shared request pipeline used by all resource clients.
 */
export class RequestExecutor {
  constructor(private readonly options: ResolvedPaystackOptions) {}

  /**
   * Executes a Paystack API request and returns the typed response envelope.
   */
  async execute<T>(init: PaystackRequestInit): Promise<PaystackResponse<T>> {
    if (!init.path.startsWith('/')) {
      throw new PaystackValidationError('Request path must start with "/"');
    }

    const url = appendQuery(`${this.options.baseUrl}${init.path}`, init.query);
    const hasBody = init.body !== undefined;
    const headers = this.buildHeaders(init.headers, hasBody);
    const timeout = init.timeout ?? this.options.timeout;

    const httpRequest: HttpRequest = {
      method: init.method,
      url,
      headers,
      body: init.body,
      timeout,
      ...(init.signal !== undefined ? { signal: init.signal } : {}),
    };

    let response;
    try {
      response = await this.options.adapter.request<unknown>(httpRequest);
    } catch (error) {
      throw this.normalizeTransportError(error);
    }

    return this.parseResponse<T>(response.status, response.headers, response.data);
  }

  private buildHeaders(
    extra: Record<string, string> | undefined,
    hasBody: boolean,
  ): Record<string, string> {
    if (extra) {
      for (const key of Object.keys(extra)) {
        if (key.toLowerCase() === 'authorization') {
          throw new PaystackValidationError(
            'Per-request Authorization headers are not allowed; the SDK injects Bearer authentication',
          );
        }
      }
    }

    const headers: Record<string, string> = {
      Accept: 'application/json',
      ...this.options.headers,
      ...extra,
      Authorization: `Bearer ${this.options.secretKey}`,
    };

    if (hasBody && !hasHeader(headers, 'content-type')) {
      headers['Content-Type'] = 'application/json';
    }

    return headers;
  }

  private parseResponse<T>(
    statusCode: number,
    headers: Headers,
    data: unknown,
  ): PaystackResponse<T> {
    const requestId =
      headers.get('x-request-id') ?? headers.get('x-paystack-request-id') ?? undefined;
    const secretKey = this.options.secretKey;

    if (statusCode === 204) {
      throw new PaystackResponseError('Unexpected empty response from Paystack', {
        statusCode,
        ...(requestId !== undefined ? { requestId } : {}),
        secretKey,
      });
    }

    if (typeof data === 'string') {
      const trimmed = data.trim();
      if (
        (trimmed.startsWith('{') && trimmed.endsWith('}')) ||
        (trimmed.startsWith('[') && trimmed.endsWith(']'))
      ) {
        try {
          data = JSON.parse(trimmed) as unknown;
        } catch (cause) {
          throw new PaystackResponseError('Failed to parse JSON response from Paystack', {
            statusCode,
            cause,
            details: { body: trimmed.slice(0, 500) },
            ...(requestId !== undefined ? { requestId } : {}),
            secretKey,
          });
        }
      }
    }

    if (statusCode === 401 || statusCode === 403) {
      const message = extractMessage(data) ?? 'Authentication with Paystack failed';
      throw new PaystackAuthenticationError(message, {
        statusCode,
        details: data,
        ...(requestId !== undefined ? { requestId } : {}),
        secretKey,
      });
    }

    if (statusCode === 429) {
      const message = extractMessage(data) ?? 'Paystack rate limit exceeded';
      const retryAfterMs = parseRetryAfter(headers.get('retry-after'));
      throw new PaystackRateLimitError(message, {
        statusCode,
        details: data,
        ...(retryAfterMs !== undefined ? { retryAfterMs } : {}),
        ...(requestId !== undefined ? { requestId } : {}),
        secretKey,
      });
    }

    if (statusCode === 400 || statusCode === 422) {
      const message = extractMessage(data) ?? 'Paystack rejected the request as invalid';
      throw new PaystackValidationError(message, {
        statusCode,
        details: data,
        ...(requestId !== undefined ? { requestId } : {}),
        secretKey,
      });
    }

    if (statusCode < 200 || statusCode >= 300) {
      const message = extractMessage(data) ?? `Paystack request failed with status ${statusCode}`;
      throw new PaystackApiError(message, {
        statusCode,
        details: data,
        ...(requestId !== undefined ? { requestId } : {}),
        secretKey,
      });
    }

    if (!isPaystackResponseEnvelope(data)) {
      throw new PaystackResponseError('Unexpected Paystack response shape', {
        statusCode,
        details: data,
        ...(requestId !== undefined ? { requestId } : {}),
        secretKey,
      });
    }

    if (data.status !== true) {
      throw new PaystackApiError(data.message || 'Paystack returned status: false', {
        statusCode,
        details: data,
        ...(requestId !== undefined ? { requestId } : {}),
        secretKey,
      });
    }

    return data as PaystackResponse<T>;
  }

  private normalizeTransportError(error: unknown): Error {
    if (
      error instanceof PaystackTimeoutError ||
      error instanceof PaystackNetworkError ||
      error instanceof PaystackValidationError ||
      error instanceof PaystackApiError ||
      error instanceof PaystackResponseError
    ) {
      return error;
    }

    if (isAbortError(error)) {
      return new PaystackTimeoutError('Request was aborted', {
        cause: error,
        secretKey: this.options.secretKey,
      });
    }

    const message = error instanceof Error ? error.message : 'Network request failed';
    return new PaystackNetworkError(message, {
      cause: error,
      secretKey: this.options.secretKey,
    });
  }
}

function extractMessage(data: unknown): string | undefined {
  if (!data || typeof data !== 'object') {
    return undefined;
  }
  const message = (data as Record<string, unknown>)['message'];
  return typeof message === 'string' ? message : undefined;
}

function parseRetryAfter(value: string | null): number | undefined {
  if (!value) {
    return undefined;
  }
  const asNumber = Number(value);
  if (Number.isFinite(asNumber) && asNumber >= 0) {
    return asNumber * 1000;
  }
  const date = Date.parse(value);
  if (!Number.isNaN(date)) {
    const delta = date - Date.now();
    return delta > 0 ? delta : 0;
  }
  return undefined;
}

function isAbortError(error: unknown): boolean {
  if (!error || typeof error !== 'object') {
    return false;
  }
  const name = 'name' in error ? String(error.name) : '';
  return name === 'AbortError' || name === 'TimeoutError' || name === 'CanceledError';
}

function hasHeader(headers: Record<string, string>, name: string): boolean {
  const target = name.toLowerCase();
  return Object.keys(headers).some((key) => key.toLowerCase() === target);
}
