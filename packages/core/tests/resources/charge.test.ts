import { describe, expect, it } from 'vitest';
import { createResourceTestClient, ok } from '../helpers/resource-client.js';

describe('ChargeResource', () => {
  it('maps create and continuation endpoints', async () => {
    const { client, adapter } = createResourceTestClient();
    adapter.setHandler(() => ok({ status: 'success', reference: 'ref_1' }));

    await client.charge.create({
      email: 'a@b.com',
      amount: '10000',
      bank: { code: '057', account_number: '0000000000' },
    });
    await client.charge.submitPin({ pin: '1234', reference: 'ref_1' });
    await client.charge.submitOtp({ otp: '123456', reference: 'ref_1' });
    await client.charge.submitPhone({ phone: '08012345678', reference: 'ref_1' });
    await client.charge.submitBirthday({ birthday: '1990-01-01', reference: 'ref_1' });
    await client.charge.submitAddress({
      address: '1 Main',
      city: 'Accra',
      state: 'GA',
      zip_code: '00233',
      reference: 'ref_1',
    });
    await client.charge.check('ref_1');

    expect(adapter.calls.map((c) => [c.request.method, c.request.url])).toEqual([
      ['POST', 'https://api.paystack.co/charge'],
      ['POST', 'https://api.paystack.co/charge/submit_pin'],
      ['POST', 'https://api.paystack.co/charge/submit_otp'],
      ['POST', 'https://api.paystack.co/charge/submit_phone'],
      ['POST', 'https://api.paystack.co/charge/submit_birthday'],
      ['POST', 'https://api.paystack.co/charge/submit_address'],
      ['GET', 'https://api.paystack.co/charge/ref_1'],
    ]);
  });
});
