import type { HttpMethod } from '../http/interfaces/http-method.js';
import type { RequestExecutor } from '../http/request-executor.js';
import type { PaystackResponse } from '../types/response.js';

/**
 * Shared helpers for resource clients. All HTTP still goes through {@link RequestExecutor}.
 */
export abstract class BaseResource {
  constructor(protected readonly executor: RequestExecutor) {}

  protected request<T>(
    method: HttpMethod,
    path: string,
    options: { query?: Record<string, unknown>; body?: unknown } = {},
  ): Promise<PaystackResponse<T>> {
    return this.executor.execute<T>({
      method,
      path,
      ...(options.query !== undefined ? { query: options.query } : {}),
      ...(options.body !== undefined ? { body: options.body } : {}),
    });
  }

  protected get<T>(path: string, query?: Record<string, unknown>): Promise<PaystackResponse<T>> {
    return this.request<T>('GET', path, query !== undefined ? { query } : {});
  }

  protected post<T>(path: string, body?: unknown): Promise<PaystackResponse<T>> {
    return this.request<T>('POST', path, body !== undefined ? { body } : {});
  }

  protected put<T>(path: string, body?: unknown): Promise<PaystackResponse<T>> {
    return this.request<T>('PUT', path, body !== undefined ? { body } : {});
  }

  protected delete<T>(path: string, body?: unknown): Promise<PaystackResponse<T>> {
    return this.request<T>('DELETE', path, body !== undefined ? { body } : {});
  }
}
