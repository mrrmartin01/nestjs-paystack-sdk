import { describe, expect, it } from 'vitest';
import { createResourceTestClient, ok } from '../helpers/resource-client.js';

describe('CustomerResource', () => {
  it('create, list, fetch, update map correctly', async () => {
    const { client, adapter } = createResourceTestClient();
    adapter.setHandler(() => ok({ id: 1, customer_code: 'CUS_x', email: 'a@b.com' }));

    await client.customer.create({ email: 'a@b.com', first_name: 'Ada' });
    await client.customer.list({ page: 1 });
    await client.customer.fetch('a@b.com');
    await client.customer.update('CUS_x', { first_name: 'Ada' });

    expect(adapter.calls[0]?.request.method).toBe('POST');
    expect(adapter.calls[0]?.request.url).toBe('https://api.paystack.co/customer');
    expect(adapter.calls[1]?.request.url).toBe('https://api.paystack.co/customer?page=1');
    expect(adapter.calls[2]?.request.url).toBe('https://api.paystack.co/customer/a%40b.com');
    expect(adapter.calls[3]?.request.method).toBe('PUT');
    expect(adapter.calls[3]?.request.url).toBe('https://api.paystack.co/customer/CUS_x');
  });

  it('covers remaining customer endpoints', async () => {
    const { client, adapter } = createResourceTestClient();
    adapter.setHandler(() => ok({}));

    await client.customer.validate('CUS_x', {
      country: 'NG',
      type: 'bank_account',
      account_number: '0123456789',
      bvn: '20012345677',
      bank_code: '007',
      first_name: 'A',
      last_name: 'B',
    });
    await client.customer.setRiskAction({ customer: 'CUS_x', risk_action: 'allow' });
    await client.customer.initializeAuthorization({
      email: 'a@b.com',
      channel: 'direct_debit',
    });
    await client.customer.verifyAuthorization('ref_1');
    await client.customer.initializeDirectDebit(10, {
      account: { number: '0123456789', bank_code: '058' },
      address: { street: 'x', city: 'y', state: 'z' },
    });
    await client.customer.directDebitActivationCharge(10, { authorization_id: 1 });
    await client.customer.listMandateAuthorizations(10);
    await client.customer.deactivateAuthorization({ authorization_code: 'AUTH_x' });

    expect(adapter.calls).toHaveLength(8);
    expect(adapter.calls[0]?.request.url).toContain('/customer/CUS_x/identification');
    expect(adapter.calls[1]?.request.url).toContain('/customer/set_risk_action');
    expect(adapter.calls[2]?.request.url).toContain('/customer/authorization/initialize');
    expect(adapter.calls[3]?.request.url).toContain('/customer/authorization/verify/ref_1');
    expect(adapter.calls[4]?.request.url).toContain('/customer/10/initialize-direct-debit');
    expect(adapter.calls[5]?.request.method).toBe('PUT');
    expect(adapter.calls[6]?.request.url).toContain(
      '/customer/10/directdebit-mandate-authorizations',
    );
    expect(adapter.calls[7]?.request.url).toContain('/customer/authorization/deactivate');
  });
});
