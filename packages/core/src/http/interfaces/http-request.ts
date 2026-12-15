import type { HttpMethod } from './http-method.js';

/**
 * Transport-agnostic HTTP request.
 * Adapters must not apply Paystack authentication or business logic.
 */
export interface HttpRequest {
  method: HttpMethod;
  url: string;
  headers?: Record<string, string>;
  query?: Record<string, unknown>;
  body?: unknown;
  timeout?: number;
  signal?: AbortSignal;
}
