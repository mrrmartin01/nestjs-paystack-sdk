import type { HttpMethod } from './interfaces/http-method.js';

/**
 * High-level request input accepted by {@link RequestExecutor} / {@link PaystackClient}.
 */
export interface PaystackRequestInit {
  method: HttpMethod;
  /** Path relative to the configured base URL, e.g. `/transaction/initialize`. */
  path: string;
  query?: Record<string, unknown>;
  body?: unknown;
  headers?: Record<string, string>;
  /** Overrides the client default timeout for this request. */
  timeout?: number;
  signal?: AbortSignal;
}
