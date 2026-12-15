import { describe, expect, it } from 'vitest';
import { createResourceTestClient, ok } from '../helpers/resource-client.js';

describe('RefundResource', () => {
  it('maps create, retry, list, and fetch', async () => {
    const { client, adapter } = createResourceTestClient();
    adapter.setHandler(() => ok({ id: 1, status: 'pending' }));

    await client.refund.create({ transaction: 'ref_1', amount: 1000 });
    await client.refund.retry(99, {
      refund_account_details: {
        currency: 'NGN',
        account_number: '1234567890',
        bank_id: '9',
      },
    });
    await client.refund.list({ page: 1, currency: 'NGN' });
    await client.refund.fetch(99);

    expect(adapter.calls[0]?.request.url).toBe('https://api.paystack.co/refund');
    expect(adapter.calls[0]?.request.method).toBe('POST');
    expect(adapter.calls[1]?.request.url).toBe(
      'https://api.paystack.co/refund/retry_with_customer_details/99',
    );
    expect(adapter.calls[2]?.request.url).toBe(
      'https://api.paystack.co/refund?page=1&currency=NGN',
    );
    expect(adapter.calls[3]?.request.url).toBe('https://api.paystack.co/refund/99');
  });
});
