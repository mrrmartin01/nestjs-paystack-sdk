import type { PaystackResponse } from '../../types/response.js';
import { BaseResource } from '../base-resource.js';
import type {
  Balance,
  BalanceLedgerItem,
  FinalizeDisableTransferOtpRequest,
  ListBalanceLedgerQuery,
  ResendTransferOtpRequest,
} from './transfer-control.types.js';

/**
 * Transfers Control API resource (balance and transfer OTP settings).
 * @see https://paystack.com/docs/api/transfer-control/
 */
export class TransferControlResource extends BaseResource {
  /** Check your integration balance. */
  checkBalance(): Promise<PaystackResponse<Balance[]>> {
    return this.get<Balance[]>('/balance');
  }

  /** Fetch the balance ledger. */
  fetchBalanceLedger(
    query?: ListBalanceLedgerQuery,
  ): Promise<PaystackResponse<BalanceLedgerItem[]>> {
    return this.get<BalanceLedgerItem[]>(
      '/balance/ledger',
      query as Record<string, unknown> | undefined,
    );
  }

  /** Resend the OTP for a transfer. */
  resendOtp(body: ResendTransferOtpRequest): Promise<PaystackResponse<unknown>> {
    return this.post<unknown>('/transfer/resend_otp', body);
  }

  /** Request an OTP to disable transfer OTP requirement. */
  disableOtp(): Promise<PaystackResponse<unknown>> {
    return this.post<unknown>('/transfer/disable_otp');
  }

  /** Finalize disabling the transfer OTP requirement. */
  finalizeDisableOtp(body: FinalizeDisableTransferOtpRequest): Promise<PaystackResponse<unknown>> {
    return this.post<unknown>('/transfer/disable_otp_finalize', body);
  }

  /** Enable the transfer OTP requirement. */
  enableOtp(): Promise<PaystackResponse<unknown>> {
    return this.post<unknown>('/transfer/enable_otp');
  }
}
