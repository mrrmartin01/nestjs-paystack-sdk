import { describe, expect, it } from 'vitest';
import { createResourceTestClient, ok } from '../helpers/resource-client.js';

describe('TransactionResource', () => {
  it('initialize posts to /transaction/initialize', async () => {
    const { client, adapter } = createResourceTestClient();
    adapter.setHandler(() =>
      ok({
        authorization_url: 'https://checkout.paystack.com/x',
        access_code: 'x',
        reference: 'ref_1',
      }),
    );

    const result = await client.transaction.initialize({
      email: 'a@b.com',
      amount: 50000,
      currency: 'GHS',
    });

    expect(adapter.calls[0]?.request.method).toBe('POST');
    expect(adapter.calls[0]?.request.url).toBe('https://api.paystack.co/transaction/initialize');
    expect(adapter.calls[0]?.request.body).toEqual({
      email: 'a@b.com',
      amount: 50000,
      currency: 'GHS',
    });
    expect(result.data.reference).toBe('ref_1');
  });

  it('verify and fetch encode path segments', async () => {
    const { client, adapter } = createResourceTestClient();
    adapter.setHandler(() => ok({ id: 1, reference: 'ref/1' }));

    await client.transaction.verify('ref/1');
    await client.transaction.fetch(42);

    expect(adapter.calls[0]?.request.url).toBe(
      'https://api.paystack.co/transaction/verify/ref%2F1',
    );
    expect(adapter.calls[1]?.request.url).toBe('https://api.paystack.co/transaction/42');
  });

  it('list serializes query params', async () => {
    const { client, adapter } = createResourceTestClient();
    adapter.setHandler(() => ok([]));

    await client.transaction.list({ page: 2, status: 'success' });

    expect(adapter.calls[0]?.request.url).toBe(
      'https://api.paystack.co/transaction?page=2&status=success',
    );
  });

  it('chargeAuthorization, timeline, totals, export, partialDebit map correctly', async () => {
    const { client, adapter } = createResourceTestClient();
    adapter.setHandler(() => ok({ id: 1 }));

    await client.transaction.chargeAuthorization({
      email: 'a@b.com',
      amount: '1000',
      authorization_code: 'AUTH_x',
    });
    await client.transaction.timeline('ref_1');
    await client.transaction.totals({ from: '2024-01-01' });
    await client.transaction.export({ status: 'success' });
    await client.transaction.partialDebit({
      authorization_code: 'AUTH_x',
      currency: 'NGN',
      amount: 1000,
      email: 'a@b.com',
    });

    expect(adapter.calls.map((c) => c.request.method)).toEqual([
      'POST',
      'GET',
      'GET',
      'GET',
      'POST',
    ]);
    expect(adapter.calls[0]?.request.url).toContain('/transaction/charge_authorization');
    expect(adapter.calls[1]?.request.url).toContain('/transaction/timeline/ref_1');
    expect(adapter.calls[2]?.request.url).toContain('/transaction/totals');
    expect(adapter.calls[3]?.request.url).toContain('/transaction/export');
    expect(adapter.calls[4]?.request.url).toContain('/transaction/partial_debit');
  });
});
