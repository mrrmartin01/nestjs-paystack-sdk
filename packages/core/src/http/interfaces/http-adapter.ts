import type { HttpRequest } from './http-request.js';
import type { HttpResponse } from './http-response.js';

/**
 * Pluggable HTTP transport. Implementations must stay Paystack-agnostic.
 */
export interface HttpAdapter {
  request<T>(request: HttpRequest): Promise<HttpResponse<T>>;
}
