import { describe, expect, it } from 'vitest';
import type { PaystackClient } from '../../src/index.js';
import { createResourceTestClient, ok } from '../helpers/resource-client.js';

const BASE = 'https://api.paystack.co';

type Call = (client: PaystackClient) => Promise<unknown>;
type Case = [name: string, call: Call, method: string, path: string];

function runCases(cases: Case[]): void {
  it.each(cases)('%s', async (_name, call, method, path) => {
    const { client, adapter } = createResourceTestClient();
    adapter.setHandler(() => ok({}));
    await call(client);
    expect(adapter.calls).toHaveLength(1);
    expect(adapter.calls[0]?.request.method).toBe(method);
    expect(adapter.calls[0]?.request.url).toBe(`${BASE}${path}`);
  });
}

describe('split', () => {
  runCases([
    [
      'create',
      (c) =>
        c.split.create({
          name: 'S',
          type: 'percentage',
          currency: 'NGN',
          subaccounts: [{ subaccount: 'ACCT_1', share: 50 }],
        }),
      'POST',
      '/split',
    ],
    ['list', (c) => c.split.list({ page: 1 }), 'GET', '/split?page=1'],
    ['fetch', (c) => c.split.fetch('SPL_1'), 'GET', '/split/SPL_1'],
    ['update', (c) => c.split.update(1, { name: 'N' }), 'PUT', '/split/1'],
    [
      'addSubaccount',
      (c) => c.split.addSubaccount(1, { subaccount: 'ACCT_1', share: 10 }),
      'POST',
      '/split/1/subaccount/add',
    ],
    [
      'removeSubaccount',
      (c) => c.split.removeSubaccount(1, { subaccount: 'ACCT_1' }),
      'POST',
      '/split/1/subaccount/remove',
    ],
  ]);
});

describe('subaccount', () => {
  runCases([
    [
      'create',
      (c) =>
        c.subaccount.create({
          business_name: 'B',
          bank_code: '044',
          account_number: '0123456789',
          percentage_charge: 10,
        }),
      'POST',
      '/subaccount',
    ],
    ['list', (c) => c.subaccount.list(), 'GET', '/subaccount'],
    ['fetch', (c) => c.subaccount.fetch('ACCT_1'), 'GET', '/subaccount/ACCT_1'],
    [
      'update',
      (c) => c.subaccount.update('ACCT_1', { active: false }),
      'PUT',
      '/subaccount/ACCT_1',
    ],
  ]);
});

describe('plan', () => {
  runCases([
    [
      'create',
      (c) => c.plan.create({ name: 'P', amount: 5000, interval: 'monthly' }),
      'POST',
      '/plan',
    ],
    ['list', (c) => c.plan.list({ interval: 'monthly' }), 'GET', '/plan?interval=monthly'],
    ['fetch', (c) => c.plan.fetch('PLN_1'), 'GET', '/plan/PLN_1'],
    ['update', (c) => c.plan.update('PLN_1', { name: 'N' }), 'PUT', '/plan/PLN_1'],
  ]);
});

describe('subscription', () => {
  runCases([
    [
      'create',
      (c) => c.subscription.create({ customer: 'CUS_1', plan: 'PLN_1' }),
      'POST',
      '/subscription',
    ],
    ['list', (c) => c.subscription.list({ plan: 'PLN_1' }), 'GET', '/subscription?plan=PLN_1'],
    ['fetch', (c) => c.subscription.fetch('SUB_1'), 'GET', '/subscription/SUB_1'],
    [
      'enable',
      (c) => c.subscription.enable({ code: 'SUB_1', token: 't' }),
      'POST',
      '/subscription/enable',
    ],
    [
      'disable',
      (c) => c.subscription.disable({ code: 'SUB_1', token: 't' }),
      'POST',
      '/subscription/disable',
    ],
    [
      'generateUpdateLink',
      (c) => c.subscription.generateUpdateLink('SUB_1'),
      'GET',
      '/subscription/SUB_1/manage/link/',
    ],
    [
      'sendUpdateEmail',
      (c) => c.subscription.sendUpdateEmail('SUB_1', { email: 'a@b.co' }),
      'POST',
      '/subscription/SUB_1/manage/email/',
    ],
  ]);
});

describe('product', () => {
  runCases([
    [
      'create',
      (c) => c.product.create({ name: 'P', description: 'D', price: 100, currency: 'NGN' }),
      'POST',
      '/product',
    ],
    ['list', (c) => c.product.list(), 'GET', '/product'],
    ['fetch', (c) => c.product.fetch(5), 'GET', '/product/5'],
    ['update', (c) => c.product.update(5, { price: 200 }), 'PUT', '/product/5'],
  ]);
});

describe('page', () => {
  runCases([
    ['create', (c) => c.page.create({ name: 'Page' }), 'POST', '/page'],
    ['list', (c) => c.page.list(), 'GET', '/page'],
    ['fetch', (c) => c.page.fetch('my-slug'), 'GET', '/page/my-slug'],
    ['update', (c) => c.page.update(3, { name: 'N' }), 'PUT', '/page/3'],
    [
      'checkSlugAvailability',
      (c) => c.page.checkSlugAvailability('my-slug'),
      'GET',
      '/page/check_slug_availability/my-slug',
    ],
    ['addProducts', (c) => c.page.addProducts(3, { product: [1, 2] }), 'POST', '/page/3/product'],
  ]);
});

describe('paymentRequest', () => {
  runCases([
    ['create', (c) => c.paymentRequest.create({ customer: 'CUS_1' }), 'POST', '/paymentrequest'],
    [
      'list',
      (c) => c.paymentRequest.list({ status: 'pending' }),
      'GET',
      '/paymentrequest?status=pending',
    ],
    ['fetch', (c) => c.paymentRequest.fetch('PRQ_1'), 'GET', '/paymentrequest/PRQ_1'],
    ['verify', (c) => c.paymentRequest.verify('PRQ_1'), 'GET', '/paymentrequest/verify/PRQ_1'],
    ['notify', (c) => c.paymentRequest.notify('PRQ_1'), 'POST', '/paymentrequest/notify/PRQ_1'],
    ['totals', (c) => c.paymentRequest.totals(), 'GET', '/paymentrequest/totals'],
    [
      'finalize',
      (c) => c.paymentRequest.finalize('PRQ_1', { send_notification: true }),
      'POST',
      '/paymentrequest/finalize/PRQ_1',
    ],
    [
      'update',
      (c) => c.paymentRequest.update('PRQ_1', { amount: 1 }),
      'PUT',
      '/paymentrequest/PRQ_1',
    ],
    ['archive', (c) => c.paymentRequest.archive('PRQ_1'), 'POST', '/paymentrequest/archive/PRQ_1'],
  ]);
});

describe('settlement', () => {
  runCases([
    ['list', (c) => c.settlement.list({ status: 'success' }), 'GET', '/settlement?status=success'],
    [
      'listTransactions',
      (c) => c.settlement.listTransactions(7),
      'GET',
      '/settlement/7/transactions',
    ],
  ]);
});

describe('transferControl', () => {
  runCases([
    ['checkBalance', (c) => c.transferControl.checkBalance(), 'GET', '/balance'],
    ['fetchBalanceLedger', (c) => c.transferControl.fetchBalanceLedger(), 'GET', '/balance/ledger'],
    [
      'resendOtp',
      (c) => c.transferControl.resendOtp({ transfer_code: 'TRF_1', reason: 'transfer' }),
      'POST',
      '/transfer/resend_otp',
    ],
    ['disableOtp', (c) => c.transferControl.disableOtp(), 'POST', '/transfer/disable_otp'],
    [
      'finalizeDisableOtp',
      (c) => c.transferControl.finalizeDisableOtp({ otp: '123456' }),
      'POST',
      '/transfer/disable_otp_finalize',
    ],
    ['enableOtp', (c) => c.transferControl.enableOtp(), 'POST', '/transfer/enable_otp'],
  ]);
});

describe('bulkCharge', () => {
  runCases([
    [
      'initiate',
      (c) => c.bulkCharge.initiate([{ authorization: 'AUTH_1', amount: 100, reference: 'r1' }]),
      'POST',
      '/bulkcharge',
    ],
    ['list', (c) => c.bulkCharge.list(), 'GET', '/bulkcharge'],
    ['fetch', (c) => c.bulkCharge.fetch('BCH_1'), 'GET', '/bulkcharge/BCH_1'],
    [
      'fetchCharges',
      (c) => c.bulkCharge.fetchCharges('BCH_1', { status: 'failed' }),
      'GET',
      '/bulkcharge/BCH_1/charges?status=failed',
    ],
    ['pause', (c) => c.bulkCharge.pause('BCH_1'), 'GET', '/bulkcharge/pause/BCH_1'],
    ['resume', (c) => c.bulkCharge.resume('BCH_1'), 'GET', '/bulkcharge/resume/BCH_1'],
  ]);

  it('sends the charge array itself as the request body', async () => {
    const { client, adapter } = createResourceTestClient();
    adapter.setHandler(() => ok({}));
    const body = [{ authorization: 'AUTH_1', amount: 100, reference: 'r1' }];
    await client.bulkCharge.initiate(body);
    expect(adapter.calls[0]?.request.body).toEqual(body);
  });
});

describe('integration', () => {
  runCases([
    [
      'fetchPaymentSessionTimeout',
      (c) => c.integration.fetchPaymentSessionTimeout(),
      'GET',
      '/integration/payment_session_timeout',
    ],
    [
      'updatePaymentSessionTimeout',
      (c) => c.integration.updatePaymentSessionTimeout({ timeout: 30 }),
      'PUT',
      '/integration/payment_session_timeout',
    ],
  ]);
});

describe('dispute', () => {
  runCases([
    ['list', (c) => c.dispute.list({ status: 'pending' }), 'GET', '/dispute?status=pending'],
    ['fetch', (c) => c.dispute.fetch(1), 'GET', '/dispute/1'],
    [
      'listTransactionDisputes',
      (c) => c.dispute.listTransactionDisputes(9),
      'GET',
      '/dispute/transaction/9',
    ],
    ['update', (c) => c.dispute.update(1, { refund_amount: 100 }), 'PUT', '/dispute/1'],
    [
      'addEvidence',
      (c) =>
        c.dispute.addEvidence(1, {
          customer_email: 'a@b.co',
          customer_name: 'A',
          customer_phone: '080',
          service_details: 'd',
        }),
      'POST',
      '/dispute/1/evidence',
    ],
    [
      'getUploadUrl',
      (c) => c.dispute.getUploadUrl(1, { upload_filename: 'f.pdf' }),
      'GET',
      '/dispute/1/upload_url?upload_filename=f.pdf',
    ],
    [
      'resolve',
      (c) =>
        c.dispute.resolve(1, {
          resolution: 'declined',
          message: 'm',
          refund_amount: 0,
          uploaded_filename: 'f.pdf',
        }),
      'PUT',
      '/dispute/1/resolve',
    ],
    ['export', (c) => c.dispute.export({ page: 1 }), 'GET', '/dispute/export?page=1'],
  ]);
});

describe('verification', () => {
  runCases([
    [
      'resolveAccountNumber',
      (c) =>
        c.verification.resolveAccountNumber({ account_number: '0123456789', bank_code: '044' }),
      'GET',
      '/bank/resolve?account_number=0123456789&bank_code=044',
    ],
    [
      'validateAccount',
      (c) =>
        c.verification.validateAccount({
          bank_code: '632005',
          country_code: 'ZA',
          account_number: '0123456789',
          account_name: 'A',
          account_type: 'personal',
          document_type: 'identityNumber',
        }),
      'POST',
      '/bank/validate',
    ],
    [
      'resolveCardBin',
      (c) => c.verification.resolveCardBin('539983'),
      'GET',
      '/decision/bin/539983',
    ],
  ]);
});

describe('miscellaneous', () => {
  runCases([
    [
      'listBanks',
      (c) => c.miscellaneous.listBanks({ country: 'nigeria' }),
      'GET',
      '/bank?country=nigeria',
    ],
    ['listCountries', (c) => c.miscellaneous.listCountries(), 'GET', '/country'],
    [
      'listStates',
      (c) => c.miscellaneous.listStates({ country: 'CA' }),
      'GET',
      '/address_verification/states?country=CA',
    ],
  ]);
});

describe('dedicatedVirtualAccount', () => {
  runCases([
    [
      'create',
      (c) => c.dedicatedVirtualAccount.create({ customer: 'CUS_1' }),
      'POST',
      '/dedicated_account',
    ],
    [
      'assign',
      (c) =>
        c.dedicatedVirtualAccount.assign({
          email: 'a@b.co',
          first_name: 'A',
          last_name: 'B',
          phone: '080',
          preferred_bank: 'wema-bank',
          country: 'NG',
        }),
      'POST',
      '/dedicated_account/assign',
    ],
    [
      'list',
      (c) => c.dedicatedVirtualAccount.list({ active: true }),
      'GET',
      '/dedicated_account?active=true',
    ],
    ['fetch', (c) => c.dedicatedVirtualAccount.fetch(4), 'GET', '/dedicated_account/4'],
    [
      'requery',
      (c) =>
        c.dedicatedVirtualAccount.requery({ account_number: '123', provider_slug: 'wema-bank' }),
      'GET',
      '/dedicated_account/requery?account_number=123&provider_slug=wema-bank',
    ],
    [
      'deactivate',
      (c) => c.dedicatedVirtualAccount.deactivate(4),
      'DELETE',
      '/dedicated_account/4',
    ],
    [
      'split',
      (c) => c.dedicatedVirtualAccount.split({ customer: 'CUS_1', split_code: 'SPL_1' }),
      'POST',
      '/dedicated_account/split',
    ],
    [
      'removeSplit',
      (c) => c.dedicatedVirtualAccount.removeSplit({ account_number: '123' }),
      'DELETE',
      '/dedicated_account/split',
    ],
    [
      'fetchBankProviders',
      (c) => c.dedicatedVirtualAccount.fetchBankProviders(),
      'GET',
      '/dedicated_account/available_providers',
    ],
  ]);
});

describe('terminal', () => {
  runCases([
    [
      'sendEvent',
      (c) => c.terminal.sendEvent('T1', { type: 'invoice', action: 'process', data: { id: 1 } }),
      'POST',
      '/terminal/T1/event',
    ],
    ['fetchPresence', (c) => c.terminal.fetchPresence('T1'), 'GET', '/terminal/T1/presence'],
    ['list', (c) => c.terminal.list({ perPage: 5 }), 'GET', '/terminal?perPage=5'],
    ['fetch', (c) => c.terminal.fetch('T1'), 'GET', '/terminal/T1'],
    ['update', (c) => c.terminal.update('T1', { name: 'N' }), 'PUT', '/terminal/T1'],
    [
      'commission',
      (c) => c.terminal.commission({ serial_number: 'SN1' }),
      'POST',
      '/terminal/commission_device',
    ],
    [
      'decommission',
      (c) => c.terminal.decommission({ serial_number: 'SN1' }),
      'POST',
      '/terminal/decommission_device',
    ],
  ]);
});

describe('virtualTerminal', () => {
  const destinations = [{ target: '2348012345678', name: 'Support' }];
  runCases([
    [
      'create',
      (c) => c.virtualTerminal.create({ name: 'VT', destinations }),
      'POST',
      '/virtual_terminal',
    ],
    [
      'list',
      (c) => c.virtualTerminal.list({ status: 'active' }),
      'GET',
      '/virtual_terminal?status=active',
    ],
    ['fetch', (c) => c.virtualTerminal.fetch('VT_1'), 'GET', '/virtual_terminal/VT_1'],
    [
      'update',
      (c) => c.virtualTerminal.update('VT_1', { name: 'N' }),
      'PUT',
      '/virtual_terminal/VT_1',
    ],
    [
      'deactivate',
      (c) => c.virtualTerminal.deactivate('VT_1'),
      'PUT',
      '/virtual_terminal/VT_1/deactivate',
    ],
    [
      'assignDestination',
      (c) => c.virtualTerminal.assignDestination('VT_1', { destinations }),
      'POST',
      '/virtual_terminal/VT_1/destination/assign',
    ],
    [
      'unassignDestination',
      (c) => c.virtualTerminal.unassignDestination('VT_1', { destinations }),
      'POST',
      '/virtual_terminal/VT_1/destination/unassign',
    ],
    [
      'addSplitCode',
      (c) => c.virtualTerminal.addSplitCode('VT_1', { split_code: 'SPL_1' }),
      'POST',
      '/virtual_terminal/VT_1/split_code',
    ],
    [
      'removeSplitCode',
      (c) => c.virtualTerminal.removeSplitCode('VT_1', { split_code: 'SPL_1' }),
      'DELETE',
      '/virtual_terminal/VT_1/split_code',
    ],
  ]);
});

describe('applePay', () => {
  runCases([
    [
      'registerDomain',
      (c) => c.applePay.registerDomain({ domainName: 'example.com' }),
      'POST',
      '/apple-pay/domain',
    ],
    ['listDomains', (c) => c.applePay.listDomains(), 'GET', '/apple-pay/domain'],
    [
      'unregisterDomain',
      (c) => c.applePay.unregisterDomain({ domainName: 'example.com' }),
      'DELETE',
      '/apple-pay/domain',
    ],
  ]);
});

describe('directDebit', () => {
  runCases([
    [
      'triggerActivationCharge',
      (c) => c.directDebit.triggerActivationCharge({ customer_ids: [1, 2] }),
      'PUT',
      '/directdebit/activation-charge',
    ],
    [
      'listMandateAuthorizations',
      (c) => c.directDebit.listMandateAuthorizations({ status: 'active' }),
      'GET',
      '/directdebit/mandate-authorizations?status=active',
    ],
  ]);
});

describe('order', () => {
  runCases([
    [
      'create',
      (c) => c.order.create({ customer: 'CUS_1', line_items: [{ product_id: 1, quantity: 2 }] }),
      'POST',
      '/order',
    ],
    ['list', (c) => c.order.list(), 'GET', '/order'],
    ['fetch', (c) => c.order.fetch(1), 'GET', '/order/1'],
    ['listProductOrders', (c) => c.order.listProductOrders(8), 'GET', '/order/product/8'],
    ['validate', (c) => c.order.validate('ORD_1'), 'GET', '/order/ORD_1/validate'],
  ]);
});

describe('storefront', () => {
  runCases([
    ['create', (c) => c.storefront.create({ name: 'Shop' }), 'POST', '/storefront'],
    ['list', (c) => c.storefront.list(), 'GET', '/storefront'],
    ['fetch', (c) => c.storefront.fetch(1), 'GET', '/storefront/1'],
    ['update', (c) => c.storefront.update(1, { name: 'N' }), 'PUT', '/storefront/1'],
    ['remove', (c) => c.storefront.remove(1), 'DELETE', '/storefront/1'],
    ['verifySlug', (c) => c.storefront.verifySlug('shop'), 'GET', '/storefront/verify/shop'],
    ['listOrders', (c) => c.storefront.listOrders(1), 'GET', '/storefront/1/orders'],
    [
      'addProducts',
      (c) => c.storefront.addProducts(1, { products: [1, 2] }),
      'POST',
      '/storefront/1/product',
    ],
    ['listProducts', (c) => c.storefront.listProducts(1), 'GET', '/storefront/1/products'],
    ['publish', (c) => c.storefront.publish(1), 'POST', '/storefront/1/publish'],
    ['duplicate', (c) => c.storefront.duplicate('shop'), 'POST', '/storefront/shop/duplicate'],
  ]);
});

describe('preauthorization', () => {
  runCases([
    [
      'initialize',
      (c) => c.preauthorization.initialize({ amount: 1000, email: 'a@b.co', currency: 'NGN' }),
      'POST',
      '/preauthorization/initialize',
    ],
    [
      'capture',
      (c) => c.preauthorization.capture({ reference: 'r1', amount: 500 }),
      'POST',
      '/preauthorization/capture',
    ],
    [
      'reserve',
      (c) =>
        c.preauthorization.reserve({
          authorization_code: 'AUTH_1',
          amount: 500,
          email: 'a@b.co',
        }),
      'POST',
      '/preauthorization/reserve_authorization',
    ],
    ['verify', (c) => c.preauthorization.verify('r1'), 'GET', '/preauthorization/verify/r1'],
    [
      'release',
      (c) => c.preauthorization.release({ reference: 'r1' }),
      'POST',
      '/preauthorization/release',
    ],
    ['list', (c) => c.preauthorization.list(), 'GET', '/preauthorization'],
  ]);
});

describe('path encoding', () => {
  it('encodes path segments', async () => {
    const { client, adapter } = createResourceTestClient();
    adapter.setHandler(() => ok({}));
    await client.plan.fetch('a/b c');
    expect(adapter.calls[0]?.request.url).toBe(`${BASE}/plan/a%2Fb%20c`);
  });
});
