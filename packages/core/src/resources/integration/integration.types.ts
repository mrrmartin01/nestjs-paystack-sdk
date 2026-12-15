export interface PaymentSessionTimeout {
  payment_session_timeout?: number | null;
  [key: string]: unknown;
}

export interface UpdatePaymentSessionTimeoutRequest {
  /** Time in seconds before an inactive session times out. Use 0 to cancel the timeout. */
  timeout: number;
}
