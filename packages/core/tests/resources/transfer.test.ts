import { describe, expect, it } from 'vitest';
import { createResourceTestClient, ok } from '../helpers/resource-client.js';

describe('TransferResource', () => {
  it('maps initiate, finalize, bulk, list, fetch, verify', async () => {
    const { client, adapter } = createResourceTestClient();
    adapter.setHandler(() => ok({ id: 1, transfer_code: 'TRF_x', status: 'success' }));

    await client.transfer.initiate({
      source: 'balance',
      amount: 10000,
      recipient: 'RCP_x',
      reference: 'acv_1234567890abcd',
    });
    await client.transfer.finalize({ transfer_code: 'TRF_x', otp: '123456' });
    await client.transfer.bulk({
      source: 'balance',
      currency: 'NGN',
      transfers: [{ amount: 1000, recipient: 'RCP_x', reference: 'acv_1234567890abce' }],
    });
    await client.transfer.list({ recipient: 28 });
    await client.transfer.fetch('TRF_x');
    await client.transfer.verify('acv_1234567890abcd');

    expect(adapter.calls.map((c) => [c.request.method, c.request.url])).toEqual([
      ['POST', 'https://api.paystack.co/transfer'],
      ['POST', 'https://api.paystack.co/transfer/finalize_transfer'],
      ['POST', 'https://api.paystack.co/transfer/bulk'],
      ['GET', 'https://api.paystack.co/transfer?recipient=28'],
      ['GET', 'https://api.paystack.co/transfer/TRF_x'],
      ['GET', 'https://api.paystack.co/transfer/verify/acv_1234567890abcd'],
    ]);
  });
});
