import type { HttpAdapter } from '../../src/http/interfaces/http-adapter.js';
import type { HttpRequest } from '../../src/http/interfaces/http-request.js';
import type { HttpResponse } from '../../src/http/interfaces/http-response.js';

export interface MockAdapterCall {
  request: HttpRequest;
}

export class MockAdapter implements HttpAdapter {
  readonly calls: MockAdapterCall[] = [];
  private handler: (request: HttpRequest) => Promise<HttpResponse<unknown>> | HttpResponse<unknown>;

  constructor(
    handler?: (request: HttpRequest) => Promise<HttpResponse<unknown>> | HttpResponse<unknown>,
  ) {
    this.handler =
      handler ??
      (() => ({
        status: 200,
        headers: new Headers({ 'content-type': 'application/json' }),
        data: { status: true, message: 'OK', data: null },
      }));
  }

  setHandler(
    handler: (request: HttpRequest) => Promise<HttpResponse<unknown>> | HttpResponse<unknown>,
  ): void {
    this.handler = handler;
  }

  async request<T>(request: HttpRequest): Promise<HttpResponse<T>> {
    this.calls.push({ request });
    const response = await this.handler(request);
    return response as HttpResponse<T>;
  }
}
