import type { PaystackResponse } from '../types/response.js';

/**
 * Type guard for Paystack's JSON response envelope.
 */
export function isPaystackResponseEnvelope(value: unknown): value is PaystackResponse<unknown> {
  if (!value || typeof value !== 'object') {
    return false;
  }
  const record = value as Record<string, unknown>;
  return typeof record['status'] === 'boolean' && typeof record['message'] === 'string';
}
