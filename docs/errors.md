# Errors

All SDK errors extend `PaystackError`.

| Error | Typical cause |
| --- | --- |
| `PaystackValidationError` | Invalid client config or HTTP 400/422 |
| `PaystackAuthenticationError` | HTTP 401/403 |
| `PaystackRateLimitError` | HTTP 429 (`retryAfterMs` when available) |
| `PaystackApiError` | Other API failures or `status: false` envelopes |
| `PaystackNetworkError` | Transport failure before a usable response |
| `PaystackTimeoutError` | Timeout or abort |
| `PaystackResponseError` | Malformed / unexpected response body |

Secrets and `Authorization` headers are redacted from messages, `details`, and
`toJSON()` output.

```ts
import { PaystackApiError, PaystackClient } from '@mrrmartin01/paystack-core';

try {
  await client.request({ method: 'GET', path: '/transaction' });
} catch (error) {
  if (error instanceof PaystackApiError) {
    console.error(error.statusCode, error.message);
  }
  throw error;
}
