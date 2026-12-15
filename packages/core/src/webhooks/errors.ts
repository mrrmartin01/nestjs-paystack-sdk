import { PaystackError } from '../errors/paystack-error.js';

export type PaystackWebhookErrorCode =
  | 'missing_signature'
  | 'malformed_signature'
  | 'expired_timestamp'
  | 'invalid_signature'
  | 'invalid_body'
  | 'missing_secret';

/**
 * Webhook verification failure.
 */
export class PaystackWebhookVerificationError extends PaystackError {
  readonly webhookCode: PaystackWebhookErrorCode;

  constructor(message: string, code: PaystackWebhookErrorCode, options: { cause?: unknown } = {}) {
    super(message, {
      code,
      ...(options.cause !== undefined ? { cause: options.cause } : {}),
    });
    this.name = 'PaystackWebhookVerificationError';
    this.webhookCode = code;
  }
}
