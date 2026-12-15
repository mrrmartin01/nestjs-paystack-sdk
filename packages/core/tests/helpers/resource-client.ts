import { PaystackClient } from '../../src/index.js';
import { MockAdapter } from './mock-adapter.js';

export function createResourceTestClient(adapter?: MockAdapter): {
  client: PaystackClient;
  adapter: MockAdapter;
} {
  const mock = adapter ?? new MockAdapter();
  const client = new PaystackClient({
    secretKey: 'sk_test_resource',
    adapter: mock,
  });
  return { client, adapter: mock };
}

export function ok<T>(data: T, message = 'OK') {
  return {
    status: 200,
    headers: new Headers({ 'content-type': 'application/json' }),
    data: {
      status: true,
      message,
      data,
    },
  };
}
