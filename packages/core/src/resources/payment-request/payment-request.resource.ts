import type { PaystackResponse } from '../../types/response.js';
import { encodePathSegment } from '../../utils/path.js';
import { BaseResource } from '../base-resource.js';
import type {
  CreatePaymentRequestRequest,
  FinalizePaymentRequestRequest,
  ListPaymentRequestsQuery,
  PaymentRequest,
  PaymentRequestTotals,
  UpdatePaymentRequestRequest,
} from './payment-request.types.js';

/**
 * Payment Requests API resource.
 * @see https://paystack.com/docs/api/payment-request/
 */
export class PaymentRequestResource extends BaseResource {
  /** Create a payment request. */
  create(body: CreatePaymentRequestRequest): Promise<PaystackResponse<PaymentRequest>> {
    return this.post<PaymentRequest>('/paymentrequest', body);
  }

  /** List payment requests. */
  list(query?: ListPaymentRequestsQuery): Promise<PaystackResponse<PaymentRequest[]>> {
    return this.get<PaymentRequest[]>(
      '/paymentrequest',
      query as Record<string, unknown> | undefined,
    );
  }

  /** Fetch a payment request by ID or code. */
  fetch(idOrCode: string | number): Promise<PaystackResponse<PaymentRequest>> {
    return this.get<PaymentRequest>(`/paymentrequest/${encodePathSegment(idOrCode)}`);
  }

  /** Verify the status of a payment request. */
  verify(code: string): Promise<PaystackResponse<PaymentRequest>> {
    return this.get<PaymentRequest>(`/paymentrequest/verify/${encodePathSegment(code)}`);
  }

  /** Send a notification for a payment request. */
  notify(code: string): Promise<PaystackResponse<unknown>> {
    return this.post<unknown>(`/paymentrequest/notify/${encodePathSegment(code)}`);
  }

  /** Get payment request totals. */
  totals(): Promise<PaystackResponse<PaymentRequestTotals>> {
    return this.get<PaymentRequestTotals>('/paymentrequest/totals');
  }

  /** Finalize a draft payment request. */
  finalize(
    code: string,
    body?: FinalizePaymentRequestRequest,
  ): Promise<PaystackResponse<PaymentRequest>> {
    return this.post<PaymentRequest>(`/paymentrequest/finalize/${encodePathSegment(code)}`, body);
  }

  /** Update a payment request. */
  update(
    idOrCode: string | number,
    body: UpdatePaymentRequestRequest,
  ): Promise<PaystackResponse<PaymentRequest>> {
    return this.put<PaymentRequest>(`/paymentrequest/${encodePathSegment(idOrCode)}`, body);
  }

  /** Archive a payment request. */
  archive(code: string): Promise<PaystackResponse<unknown>> {
    return this.post<unknown>(`/paymentrequest/archive/${encodePathSegment(code)}`);
  }
}
