/**
 * Paystack API response envelope.
 * Preserve the full envelope; do not silently unwrap `data`.
 */
export interface PaystackResponse<T> {
  status: boolean;
  message: string;
  data: T;
  meta?: Record<string, unknown>;
}
