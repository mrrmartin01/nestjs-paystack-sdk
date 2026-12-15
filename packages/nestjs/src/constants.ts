/**
 * Injection token for resolved Paystack client options (Core `PaystackOptions`).
 */
export const PAYSTACK_OPTIONS = Symbol('PAYSTACK_OPTIONS');

/**
 * Injection token for the shared {@link PaystackClient} instance.
 */
export const PAYSTACK_CLIENT = Symbol('PAYSTACK_CLIENT');

/**
 * Injection token for the configured HTTP adapter, when one was provided.
 */
export const PAYSTACK_HTTP_ADAPTER = Symbol('PAYSTACK_HTTP_ADAPTER');

/**
 * Injection token for Nest webhook configuration.
 */
export const PAYSTACK_WEBHOOK_OPTIONS = Symbol('PAYSTACK_WEBHOOK_OPTIONS');

/**
 * Injection token for {@link PaystackWebhookVerifier}.
 */
export const PAYSTACK_WEBHOOK_VERIFIER = Symbol('PAYSTACK_WEBHOOK_VERIFIER');

/**
 * Request property / metadata key for the verified webhook event.
 */
export const PAYSTACK_WEBHOOK_EVENT = 'paystackEvent' as const;
