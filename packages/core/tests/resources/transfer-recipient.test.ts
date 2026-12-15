import { describe, expect, it } from 'vitest';
import { createResourceTestClient, ok } from '../helpers/resource-client.js';

describe('TransferRecipientResource', () => {
  it('maps CRUD and bulk endpoints', async () => {
    const { client, adapter } = createResourceTestClient();
    adapter.setHandler(() => ok({ id: 1, recipient_code: 'RCP_x' }));

    await client.transferRecipient.create({
      type: 'nuban',
      name: 'Ada',
      account_number: '0123456789',
      bank_code: '058',
      currency: 'NGN',
    });
    await client.transferRecipient.bulkCreate({
      batch: [
        {
          type: 'nuban',
          name: 'Ada',
          account_number: '0123456789',
          bank_code: '058',
        },
      ],
    });
    await client.transferRecipient.list({ perPage: 20 });
    await client.transferRecipient.fetch('RCP_x');
    await client.transferRecipient.update('RCP_x', { name: 'Ada Lovelace' });
    await client.transferRecipient.delete('RCP_x');

    expect(adapter.calls.map((c) => [c.request.method, c.request.url])).toEqual([
      ['POST', 'https://api.paystack.co/transferrecipient'],
      ['POST', 'https://api.paystack.co/transferrecipient/bulk'],
      ['GET', 'https://api.paystack.co/transferrecipient?perPage=20'],
      ['GET', 'https://api.paystack.co/transferrecipient/RCP_x'],
      ['PUT', 'https://api.paystack.co/transferrecipient/RCP_x'],
      ['DELETE', 'https://api.paystack.co/transferrecipient/RCP_x'],
    ]);
  });
});
