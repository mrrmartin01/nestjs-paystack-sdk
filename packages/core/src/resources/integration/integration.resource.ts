import type { PaystackResponse } from '../../types/response.js';
import { BaseResource } from '../base-resource.js';
import type {
  PaymentSessionTimeout,
  UpdatePaymentSessionTimeoutRequest,
} from './integration.types.js';

/**
 * Integration API resource.
 * @see https://paystack.com/docs/api/integration/
 */
export class IntegrationResource extends BaseResource {
  /** Fetch the payment session timeout on your integration. */
  fetchPaymentSessionTimeout(): Promise<PaystackResponse<PaymentSessionTimeout>> {
    return this.get<PaymentSessionTimeout>('/integration/payment_session_timeout');
  }

  /** Update the payment session timeout on your integration. */
  updatePaymentSessionTimeout(
    body: UpdatePaymentSessionTimeoutRequest,
  ): Promise<PaystackResponse<PaymentSessionTimeout>> {
    return this.put<PaymentSessionTimeout>('/integration/payment_session_timeout', body);
  }
}
