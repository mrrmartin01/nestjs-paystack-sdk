import { PaystackNetworkError, PaystackTimeoutError } from '../../errors/index.js';
import type { HttpAdapter } from '../interfaces/http-adapter.js';
import type { HttpRequest } from '../interfaces/http-request.js';
import type { HttpResponse } from '../interfaces/http-response.js';
import { appendQuery } from '../query-serializer.js';

export interface FetchAdapterOptions {
  /** Custom fetch implementation. Defaults to global `fetch`. */
  fetch?: typeof fetch;
}

/**
 * Default HTTP adapter backed by the Fetch API (Node.js 20+ and Bun).
 */
export class FetchAdapter implements HttpAdapter {
  private readonly fetchImpl: typeof fetch;

  constructor(options: FetchAdapterOptions = {}) {
    this.fetchImpl = options.fetch ?? globalThis.fetch.bind(globalThis);
  }

  async request<T>(request: HttpRequest): Promise<HttpResponse<T>> {
    const url = appendQuery(request.url, request.query);
    const { signal, cancelTimeout } = createRequestSignal(request.signal, request.timeout);

    try {
      const init: RequestInit = {
        method: request.method,
      };
      if (request.headers !== undefined) {
        init.headers = request.headers;
      }
      if (signal !== undefined) {
        init.signal = signal;
      }

      if (request.body !== undefined && request.method !== 'GET' && request.method !== 'HEAD') {
        init.body =
          typeof request.body === 'string' ||
          request.body instanceof Uint8Array ||
          request.body instanceof ArrayBuffer
            ? (request.body as Exclude<RequestInit['body'], undefined>)
            : JSON.stringify(request.body);
      }

      const response = await this.fetchImpl(url, init);
      const data = (await parseFetchBody(response)) as T;

      return {
        status: response.status,
        headers: response.headers,
        data,
      };
    } catch (error) {
      throw mapFetchError(error);
    } finally {
      cancelTimeout();
    }
  }
}

function createRequestSignal(
  external: AbortSignal | undefined,
  timeout: number | undefined,
): { signal: AbortSignal | undefined; cancelTimeout: () => void } {
  const controller = new AbortController();
  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  let externalAbort: (() => void) | undefined;

  const cancelTimeout = (): void => {
    if (timeoutId !== undefined) {
      clearTimeout(timeoutId);
      timeoutId = undefined;
    }
    if (external && externalAbort) {
      external.removeEventListener('abort', externalAbort);
      externalAbort = undefined;
    }
  };

  if (timeout !== undefined && timeout > 0) {
    timeoutId = setTimeout(() => {
      controller.abort(
        new DOMException('The operation was aborted due to timeout', 'TimeoutError'),
      );
    }, timeout);
  }

  if (external) {
    if (external.aborted) {
      controller.abort(external.reason);
    } else {
      externalAbort = () => {
        controller.abort(external.reason);
      };
      external.addEventListener('abort', externalAbort, { once: true });
    }
  }

  return { signal: controller.signal, cancelTimeout };
}

async function parseFetchBody(response: Response): Promise<unknown> {
  if (response.status === 204 || response.status === 205) {
    return undefined;
  }

  const contentType = response.headers.get('content-type') ?? '';
  const raw = await response.text();

  if (raw.length === 0) {
    return undefined;
  }

  if (contentType.includes('application/json') || looksLikeJson(raw)) {
    try {
      return JSON.parse(raw) as unknown;
    } catch {
      // Leave malformed JSON as raw text; RequestExecutor maps response errors.
      return raw;
    }
  }

  return raw;
}

function looksLikeJson(raw: string): boolean {
  const trimmed = raw.trim();
  return (
    (trimmed.startsWith('{') && trimmed.endsWith('}')) ||
    (trimmed.startsWith('[') && trimmed.endsWith(']'))
  );
}

function mapFetchError(error: unknown): Error {
  if (error instanceof PaystackNetworkError || error instanceof PaystackTimeoutError) {
    return error;
  }

  if (isAbortError(error)) {
    if (isTimeoutAbort(error)) {
      return new PaystackTimeoutError('Request timed out', { cause: error });
    }
    return new PaystackTimeoutError('Request was aborted', { cause: error });
  }

  const message = error instanceof Error ? error.message : 'Network request failed';
  return new PaystackNetworkError(message, { cause: error });
}

function isAbortError(error: unknown): boolean {
  if (!error || typeof error !== 'object') {
    return false;
  }
  const name = 'name' in error ? String(error.name) : '';
  return name === 'AbortError' || name === 'TimeoutError';
}

function isTimeoutAbort(error: unknown): boolean {
  if (!error || typeof error !== 'object') {
    return false;
  }
  if ('name' in error && error.name === 'TimeoutError') {
    return true;
  }
  if ('message' in error && typeof error.message === 'string') {
    return error.message.toLowerCase().includes('timeout');
  }
  return false;
}
