import type { PaystackWebhookEvent } from './events.js';
import type { PaystackWebhookVerificationError } from './errors.js';

/** Default timestamp tolerance documented by Paystack (seconds). */
export const DEFAULT_WEBHOOK_TOLERANCE_SECONDS = 300 as const;

export interface PaystackWebhookVerifierOptions {
  /**
   * Webhook signing secrets (`whsec_...`), including any active rotated secrets.
   * Used for the current `Paystack-Signature` scheme.
   */
  signingSecrets?: string[];
  /**
   * API secret key for deprecated `X-Paystack-Signature` verification.
   * Only used when the current signature header is absent.
   */
  legacySecretKey?: string;
  /** Allowed clock skew in seconds. Defaults to 300. */
  toleranceSeconds?: number;
  /** Overrideable clock for tests (unix seconds). */
  now?: () => number;
}

export interface PaystackWebhookVerifyInput {
  /** Raw request body bytes (or UTF-8 string). Must not be re-serialized JSON. */
  rawBody: Uint8Array | Buffer | string;
  /** Value of the `Paystack-Signature` header, if present. */
  signature?: string | null;
  /** Value of the deprecated `X-Paystack-Signature` / `x-paystack-signature` header. */
  legacySignature?: string | null;
}

export type PaystackWebhookVerificationSuccess = {
  ok: true;
  scheme: 'paystack-signature' | 'legacy';
  keyId?: string;
  timestamp?: number;
};

export type PaystackWebhookVerificationFailure = {
  ok: false;
  error: PaystackWebhookVerificationError;
};

export type PaystackWebhookVerificationResult =
  PaystackWebhookVerificationSuccess | PaystackWebhookVerificationFailure;

export type PaystackWebhookVerifyAndParseResult =
  | (PaystackWebhookVerificationSuccess & { event: PaystackWebhookEvent })
  | PaystackWebhookVerificationFailure;
