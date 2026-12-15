import { PaystackValidationError } from '../errors/index.js';
import { FetchAdapter } from '../http/adapters/fetch-adapter.js';
import {
  DEFAULT_BASE_URL,
  DEFAULT_TIMEOUT_MS,
  type PaystackOptions,
  type ResolvedPaystackOptions,
} from './options.js';

/**
 * Validates and resolves client options.
 * Throws {@link PaystackValidationError} when configuration is invalid.
 */
export function resolvePaystackOptions(options: PaystackOptions): ResolvedPaystackOptions {
  if (!options || typeof options !== 'object') {
    throw new PaystackValidationError('Paystack options are required');
  }

  const secretKey = options.secretKey;
  if (typeof secretKey !== 'string' || secretKey.trim().length === 0) {
    throw new PaystackValidationError('secretKey is required and must be a non-empty string');
  }

  const allowInsecureHttp = options.allowInsecureHttp === true;
  const baseUrl = normalizeBaseUrl(options.baseUrl ?? DEFAULT_BASE_URL, allowInsecureHttp);

  const timeout = options.timeout ?? DEFAULT_TIMEOUT_MS;
  if (!Number.isFinite(timeout) || timeout <= 0) {
    throw new PaystackValidationError('timeout must be a positive finite number of milliseconds');
  }

  if (options.adapter !== undefined && typeof options.adapter.request !== 'function') {
    throw new PaystackValidationError('adapter must implement HttpAdapter.request');
  }

  const headers = { ...(options.headers ?? {}) };
  for (const key of Object.keys(headers)) {
    if (key.toLowerCase() === 'authorization') {
      throw new PaystackValidationError(
        'Custom Authorization headers are not allowed; the SDK injects Bearer authentication',
      );
    }
  }

  return {
    secretKey: secretKey.trim(),
    baseUrl,
    timeout,
    adapter: options.adapter ?? new FetchAdapter(),
    headers,
    allowInsecureHttp,
  };
}

function normalizeBaseUrl(baseUrl: string, allowInsecureHttp: boolean): string {
  if (typeof baseUrl !== 'string' || baseUrl.trim().length === 0) {
    throw new PaystackValidationError('baseUrl must be a non-empty string');
  }

  let parsed: URL;
  try {
    parsed = new URL(baseUrl);
  } catch {
    throw new PaystackValidationError('baseUrl must be a valid absolute URL');
  }

  if (parsed.protocol === 'https:') {
    return stripTrailingSlash(parsed.toString());
  }

  if (parsed.protocol === 'http:') {
    if (!allowInsecureHttp) {
      throw new PaystackValidationError(
        'baseUrl must use HTTPS. Set allowInsecureHttp: true only for local testing.',
      );
    }
    return stripTrailingSlash(parsed.toString());
  }

  throw new PaystackValidationError('baseUrl must use the http or https scheme');
}

function stripTrailingSlash(url: string): string {
  return url.endsWith('/') ? url.slice(0, -1) : url;
}
