import { Inject, Injectable } from '@nestjs/common';
import type { PaystackClient } from '@mrrmartin01/paystack-core';
import { PAYSTACK_CLIENT } from '../constants.js';

/**
 * Thin NestJS facade over {@link PaystackClient} resource clients.
 * Does not duplicate Core HTTP or resource logic.
 */
@Injectable()
export class PaystackService {
  constructor(
    @Inject(PAYSTACK_CLIENT)
    private readonly client: PaystackClient,
  ) {}

  /** Underlying Core client (advanced use). */
  get rawClient(): PaystackClient {
    return this.client;
  }

  get transaction() {
    return this.client.transaction;
  }

  get customer() {
    return this.client.customer;
  }

  get charge() {
    return this.client.charge;
  }

  get refund() {
    return this.client.refund;
  }

  get transferRecipient() {
    return this.client.transferRecipient;
  }

  get transfer() {
    return this.client.transfer;
  }

  get split() {
    return this.client.split;
  }

  get subaccount() {
    return this.client.subaccount;
  }

  get plan() {
    return this.client.plan;
  }

  get subscription() {
    return this.client.subscription;
  }

  get product() {
    return this.client.product;
  }

  get page() {
    return this.client.page;
  }

  get paymentRequest() {
    return this.client.paymentRequest;
  }

  get settlement() {
    return this.client.settlement;
  }

  get transferControl() {
    return this.client.transferControl;
  }

  get bulkCharge() {
    return this.client.bulkCharge;
  }

  get integration() {
    return this.client.integration;
  }

  get dispute() {
    return this.client.dispute;
  }

  get verification() {
    return this.client.verification;
  }

  get miscellaneous() {
    return this.client.miscellaneous;
  }

  get dedicatedVirtualAccount() {
    return this.client.dedicatedVirtualAccount;
  }

  get terminal() {
    return this.client.terminal;
  }

  get virtualTerminal() {
    return this.client.virtualTerminal;
  }

  get applePay() {
    return this.client.applePay;
  }

  get directDebit() {
    return this.client.directDebit;
  }

  get order() {
    return this.client.order;
  }

  get storefront() {
    return this.client.storefront;
  }

  get preauthorization() {
    return this.client.preauthorization;
  }
}
