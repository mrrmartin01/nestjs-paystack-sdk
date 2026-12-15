import type { HttpAdapter } from '../http/interfaces/http-adapter.js';

/** Default Paystack API base URL. */
export const DEFAULT_BASE_URL = 'https://api.paystack.co' as const;

/**
 * Default request timeout in milliseconds.
 * Every request uses this value unless overridden per client or per call.
 */
export const DEFAULT_TIMEOUT_MS = 30_000 as const;

/**
 * Public configuration for {@link PaystackClient}.
 */
export interface PaystackOptions {
  /** Paystack secret key. Mandatory. Never logged or serialized by the SDK. */
  secretKey: string;
  /** API base URL. Defaults to `https://api.paystack.co`. */
  baseUrl?: string;
  /** Request timeout in milliseconds. Defaults to {@link DEFAULT_TIMEOUT_MS}. */
  timeout?: number;
  /** HTTP transport. Defaults to FetchAdapter. */
  adapter?: HttpAdapter;
  /** Extra headers merged into every request (cannot override Authorization). */
  headers?: Record<string, string>;
  /**
   * Allow non-HTTPS base URLs for local testing only.
   * Production destinations must use HTTPS. Default: `false`.
   */
  allowInsecureHttp?: boolean;
}

/**
 * Validated, fully-resolved client options used by the request pipeline.
 */
export interface ResolvedPaystackOptions {
  secretKey: string;
  baseUrl: string;
  timeout: number;
  adapter: HttpAdapter;
  headers: Record<string, string>;
  allowInsecureHttp: boolean;
}
