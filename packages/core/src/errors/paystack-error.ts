import { redactValue } from '../utils/redact.js';

export interface PaystackErrorOptions {
  cause?: unknown;
  statusCode?: number;
  code?: string;
  requestId?: string;
  details?: unknown;
  /** Used only for redaction; never stored on the error. */
  secretKey?: string;
}

/**
 * Base error for all SDK failures.
 */
export class PaystackError extends Error {
  readonly statusCode?: number;
  readonly code?: string;
  readonly requestId?: string;
  readonly details?: unknown;

  constructor(message: string, options: PaystackErrorOptions = {}) {
    const redactedMessage = options.secretKey
      ? String(redactValue(message, options.secretKey))
      : message;
    super(redactedMessage, options.cause !== undefined ? { cause: options.cause } : undefined);
    this.name = 'PaystackError';
    if (options.statusCode !== undefined) {
      this.statusCode = options.statusCode;
    }
    if (options.code !== undefined) {
      this.code = options.code;
    }
    if (options.requestId !== undefined) {
      this.requestId = options.requestId;
    }
    if (options.details !== undefined) {
      this.details = redactValue(options.details, options.secretKey);
    }
  }

  toJSON(): Record<string, unknown> {
    return {
      name: this.name,
      message: this.message,
      statusCode: this.statusCode,
      code: this.code,
      requestId: this.requestId,
      details: this.details,
    };
  }
}

/**
 * Paystack returned an API error envelope or non-success HTTP status with a body.
 */
export class PaystackApiError extends PaystackError {
  constructor(message: string, options: PaystackErrorOptions = {}) {
    super(message, options);
    this.name = 'PaystackApiError';
  }
}

/**
 * Authentication or authorization failed (HTTP 401/403).
 */
export class PaystackAuthenticationError extends PaystackApiError {
  constructor(message: string, options: PaystackErrorOptions = {}) {
    super(message, options);
    this.name = 'PaystackAuthenticationError';
  }
}

/**
 * Invalid configuration or request input (client-side or HTTP 400/422).
 */
export class PaystackValidationError extends PaystackError {
  constructor(message: string, options: PaystackErrorOptions = {}) {
    super(message, options);
    this.name = 'PaystackValidationError';
  }
}

/**
 * Rate limited by Paystack (HTTP 429).
 */
export class PaystackRateLimitError extends PaystackApiError {
  readonly retryAfterMs?: number;

  constructor(message: string, options: PaystackErrorOptions & { retryAfterMs?: number } = {}) {
    super(message, options);
    this.name = 'PaystackRateLimitError';
    if (options.retryAfterMs !== undefined) {
      this.retryAfterMs = options.retryAfterMs;
    }
  }

  override toJSON(): Record<string, unknown> {
    return {
      ...super.toJSON(),
      retryAfterMs: this.retryAfterMs,
    };
  }
}

/**
 * Transport-level failure before a usable HTTP response was received.
 */
export class PaystackNetworkError extends PaystackError {
  constructor(message: string, options: PaystackErrorOptions = {}) {
    super(message, options);
    this.name = 'PaystackNetworkError';
  }
}

/**
 * Request exceeded the configured timeout or was aborted due to timeout.
 */
export class PaystackTimeoutError extends PaystackError {
  constructor(message: string, options: PaystackErrorOptions = {}) {
    super(message, options);
    this.name = 'PaystackTimeoutError';
  }
}

/**
 * Response could not be parsed or did not match expected shape/content type.
 */
export class PaystackResponseError extends PaystackError {
  constructor(message: string, options: PaystackErrorOptions = {}) {
    super(message, options);
    this.name = 'PaystackResponseError';
  }
}
