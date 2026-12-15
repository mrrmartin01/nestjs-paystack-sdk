import {
  DEFAULT_BASE_URL,
  DEFAULT_TIMEOUT_MS,
  type PaystackOptions,
  type ResolvedPaystackOptions,
} from '../config/options.js';
import { resolvePaystackOptions } from '../config/validate.js';
import type { PaystackRequestInit } from '../http/request.js';
import { RequestExecutor } from '../http/request-executor.js';
import { SplitResource } from '../resources/split/index.js';
import { SubaccountResource } from '../resources/subaccount/index.js';
import { PlanResource } from '../resources/plan/index.js';
import { SubscriptionResource } from '../resources/subscription/index.js';
import { ProductResource } from '../resources/product/index.js';
import { PageResource } from '../resources/page/index.js';
import { PaymentRequestResource } from '../resources/payment-request/index.js';
import { SettlementResource } from '../resources/settlement/index.js';
import { TransferControlResource } from '../resources/transfer-control/index.js';
import { BulkChargeResource } from '../resources/bulk-charge/index.js';
import { IntegrationResource } from '../resources/integration/index.js';
import { DisputeResource } from '../resources/dispute/index.js';
import { VerificationResource } from '../resources/verification/index.js';
import { MiscellaneousResource } from '../resources/miscellaneous/index.js';
import { DedicatedVirtualAccountResource } from '../resources/dedicated-virtual-account/index.js';
import { TerminalResource } from '../resources/terminal/index.js';
import { VirtualTerminalResource } from '../resources/virtual-terminal/index.js';
import { ApplePayResource } from '../resources/apple-pay/index.js';
import { DirectDebitResource } from '../resources/direct-debit/index.js';
import { OrderResource } from '../resources/order/index.js';
import { StorefrontResource } from '../resources/storefront/index.js';
import { PreauthorizationResource } from '../resources/preauthorization/index.js';
import { ChargeResource } from '../resources/charge/index.js';
import { CustomerResource } from '../resources/customer/index.js';
import { RefundResource } from '../resources/refund/index.js';
import { TransactionResource } from '../resources/transaction/index.js';
import { TransferResource } from '../resources/transfer/index.js';
import { TransferRecipientResource } from '../resources/transfer-recipient/index.js';
import type { PaystackResponse } from '../types/response.js';
import { REDACTED } from '../utils/redact.js';

/**
 * Public Paystack SDK client.
 * Composes resource clients that share one {@link RequestExecutor}.
 */
export class PaystackClient {
  private readonly options: ResolvedPaystackOptions;
  private readonly executor: RequestExecutor;

  /** Transactions API. */
  readonly transaction: TransactionResource;
  /** Customers API. */
  readonly customer: CustomerResource;
  /** Charges API. */
  readonly charge: ChargeResource;
  /** Refunds API. */
  readonly refund: RefundResource;
  /** Transfer recipients API. */
  readonly transferRecipient: TransferRecipientResource;
  /** Transfers API. */
  readonly transfer: TransferResource;
  /** Transaction splits API. */
  readonly split: SplitResource;
  /** Subaccounts API. */
  readonly subaccount: SubaccountResource;
  /** Plans API. */
  readonly plan: PlanResource;
  /** Subscriptions API. */
  readonly subscription: SubscriptionResource;
  /** Products API. */
  readonly product: ProductResource;
  /** Payment pages API. */
  readonly page: PageResource;
  /** Payment requests API. */
  readonly paymentRequest: PaymentRequestResource;
  /** Settlements API. */
  readonly settlement: SettlementResource;
  /** Transfer control (balance and OTP) API. */
  readonly transferControl: TransferControlResource;
  /** Bulk charges API. */
  readonly bulkCharge: BulkChargeResource;
  /** Integration settings API. */
  readonly integration: IntegrationResource;
  /** Disputes API. */
  readonly dispute: DisputeResource;
  /** Verification API. */
  readonly verification: VerificationResource;
  /** Miscellaneous API (banks, countries, states). */
  readonly miscellaneous: MiscellaneousResource;
  /** Dedicated virtual accounts API. */
  readonly dedicatedVirtualAccount: DedicatedVirtualAccountResource;
  /** Terminal API. */
  readonly terminal: TerminalResource;
  /** Virtual terminal API. */
  readonly virtualTerminal: VirtualTerminalResource;
  /** Apple Pay API. */
  readonly applePay: ApplePayResource;
  /** Direct debit API. */
  readonly directDebit: DirectDebitResource;
  /** Orders API. */
  readonly order: OrderResource;
  /** Storefronts API. */
  readonly storefront: StorefrontResource;
  /** Preauthorization API. */
  readonly preauthorization: PreauthorizationResource;

  constructor(options: PaystackOptions) {
    this.options = resolvePaystackOptions(options);
    this.executor = new RequestExecutor(this.options);

    this.transaction = new TransactionResource(this.executor);
    this.customer = new CustomerResource(this.executor);
    this.charge = new ChargeResource(this.executor);
    this.refund = new RefundResource(this.executor);
    this.transferRecipient = new TransferRecipientResource(this.executor);
    this.transfer = new TransferResource(this.executor);
    this.split = new SplitResource(this.executor);
    this.subaccount = new SubaccountResource(this.executor);
    this.plan = new PlanResource(this.executor);
    this.subscription = new SubscriptionResource(this.executor);
    this.product = new ProductResource(this.executor);
    this.page = new PageResource(this.executor);
    this.paymentRequest = new PaymentRequestResource(this.executor);
    this.settlement = new SettlementResource(this.executor);
    this.transferControl = new TransferControlResource(this.executor);
    this.bulkCharge = new BulkChargeResource(this.executor);
    this.integration = new IntegrationResource(this.executor);
    this.dispute = new DisputeResource(this.executor);
    this.verification = new VerificationResource(this.executor);
    this.miscellaneous = new MiscellaneousResource(this.executor);
    this.dedicatedVirtualAccount = new DedicatedVirtualAccountResource(this.executor);
    this.terminal = new TerminalResource(this.executor);
    this.virtualTerminal = new VirtualTerminalResource(this.executor);
    this.applePay = new ApplePayResource(this.executor);
    this.directDebit = new DirectDebitResource(this.executor);
    this.order = new OrderResource(this.executor);
    this.storefront = new StorefrontResource(this.executor);
    this.preauthorization = new PreauthorizationResource(this.executor);
  }

  /**
   * Low-level request helper for endpoints without a dedicated resource method yet.
   */
  request<T>(init: PaystackRequestInit): Promise<PaystackResponse<T>> {
    return this.executor.execute<T>(init);
  }

  /**
   * Access the shared request executor (for resource composition / advanced use).
   * @internal
   */
  get requestExecutor(): RequestExecutor {
    return this.executor;
  }

  /**
   * Safe configuration snapshot with secrets redacted.
   */
  getConfig(): Readonly<{
    baseUrl: string;
    timeout: number;
    allowInsecureHttp: boolean;
    secretKey: typeof REDACTED;
    headers: Record<string, string>;
  }> {
    const headers: Record<string, string> = {};
    for (const [key, value] of Object.entries(this.options.headers)) {
      headers[key] = key.toLowerCase() === 'authorization' ? REDACTED : value;
    }

    return {
      baseUrl: this.options.baseUrl,
      timeout: this.options.timeout,
      allowInsecureHttp: this.options.allowInsecureHttp,
      secretKey: REDACTED,
      headers,
    };
  }

  /** @internal Node.js util.inspect / console.log safety. */
  [Symbol.for('nodejs.util.inspect.custom')](): string {
    return `PaystackClient ${JSON.stringify(this.getConfig())}`;
  }

  /** JSON serialization never includes the secret key. */
  toJSON(): ReturnType<PaystackClient['getConfig']> {
    return this.getConfig();
  }
}

export { DEFAULT_BASE_URL, DEFAULT_TIMEOUT_MS };
