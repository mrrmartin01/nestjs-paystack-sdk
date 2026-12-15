# HTTP transports

All transports implement `HttpAdapter`:

```ts
interface HttpAdapter {
  request<T>(request: HttpRequest): Promise<HttpResponse<T>>;
}
```

## FetchAdapter (default)

Uses the platform Fetch API (Node.js 20+ and Bun). No extra dependencies.

```ts
import { FetchAdapter, PaystackClient } from '@mrrmartin01/paystack-core';

const paystack = new PaystackClient({
  secretKey: process.env.PAYSTACK_SECRET_KEY!,
  adapter: new FetchAdapter(),
});
```

## AxiosAdapter (optional)

Axios is **not** a mandatory Core runtime dependency. Pass your own axios
instance (or any axios-compatible client) into `AxiosAdapter`.

```bash
bun add axios
```

```ts
import axios from 'axios';
import { AxiosAdapter, PaystackClient } from '@mrrmartin01/paystack-core';

const paystack = new PaystackClient({
  secretKey: process.env.PAYSTACK_SECRET_KEY!,
  adapter: new AxiosAdapter(axios),
});
```

## Custom adapters

Implement `HttpAdapter` and inject via `PaystackOptions.adapter`. Adapters must
remain Paystack-agnostic: authentication, URL construction, and error mapping
belong to `RequestExecutor`.
