import { hmacSha512, safeEqualHex } from './crypto.js';
import type { PaystackWebhookEvent } from './events.js';
import { PaystackWebhookVerificationError } from './errors.js';
import { parsePaystackSignatureHeader } from './signature-parser.js';
import {
  DEFAULT_WEBHOOK_TOLERANCE_SECONDS,
  type PaystackWebhookVerificationResult,
  type PaystackWebhookVerifierOptions,
  type PaystackWebhookVerifyAndParseResult,
  type PaystackWebhookVerifyInput,
} from './types.js';

/**
 * Standalone Paystack webhook signature verifier.
 *
 * Verifies the current `Paystack-Signature` scheme first. The deprecated
 * `X-Paystack-Signature` scheme is only attempted when the current header is absent.
 * If `Paystack-Signature` is present but invalid, legacy verification is never used.
 */
export class PaystackWebhookVerifier {
  private readonly signingSecrets: string[];
  private readonly legacySecretKey: string | undefined;
  private readonly toleranceSeconds: number;
  private readonly now: () => number;

  constructor(options: PaystackWebhookVerifierOptions = {}) {
    this.signingSecrets = (options.signingSecrets ?? [])
      .map((secret) => secret.trim())
      .filter((secret) => secret.length > 0);
    this.legacySecretKey =
      typeof options.legacySecretKey === 'string' && options.legacySecretKey.trim().length > 0
        ? options.legacySecretKey.trim()
        : undefined;
    this.toleranceSeconds = options.toleranceSeconds ?? DEFAULT_WEBHOOK_TOLERANCE_SECONDS;
    this.now = options.now ?? (() => Math.floor(Date.now() / 1000));

    if (this.signingSecrets.length === 0 && this.legacySecretKey === undefined) {
      throw new PaystackWebhookVerificationError(
        'At least one signingSecrets entry or legacySecretKey is required',
        'missing_secret',
      );
    }
  }

  /**
   * Verifies signature material without parsing JSON.
   */
  verify(input: PaystackWebhookVerifyInput): PaystackWebhookVerificationResult {
    try {
      const rawBody = normalizeRawBody(input.rawBody);
      const currentHeader = normalizeHeader(input.signature);

      if (currentHeader !== null) {
        return this.verifyCurrentSignature(rawBody, currentHeader);
      }

      const legacyHeader = normalizeHeader(input.legacySignature);
      if (legacyHeader !== null) {
        return this.verifyLegacySignature(rawBody, legacyHeader);
      }

      return failure('missing_signature', 'Missing Paystack webhook signature headers');
    } catch (error) {
      if (error instanceof PaystackWebhookVerificationError) {
        return { ok: false, error };
      }
      throw error;
    }
  }

  /**
   * Verifies the signature, then parses the raw body as a webhook event.
   * Never trusts JSON before signature verification succeeds.
   */
  verifyAndParse(input: PaystackWebhookVerifyInput): PaystackWebhookVerifyAndParseResult {
    const result = this.verify(input);
    if (!result.ok) {
      return result;
    }

    try {
      const rawBody = normalizeRawBody(input.rawBody);
      const parsed = JSON.parse(Buffer.from(rawBody).toString('utf8')) as unknown;
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return parseFailure('invalid_body', 'Webhook body must be a JSON object');
      }
      const record = parsed as Record<string, unknown>;
      if (typeof record['event'] !== 'string') {
        return parseFailure('invalid_body', 'Webhook body is missing an event name');
      }

      return {
        ...result,
        event: parsed as PaystackWebhookEvent,
      };
    } catch (cause) {
      return parseFailure('invalid_body', 'Webhook body is not valid JSON', cause);
    }
  }

  /**
   * Verifies and parses, throwing {@link PaystackWebhookVerificationError} on failure.
   */
  verifyOrThrow(input: PaystackWebhookVerifyInput): PaystackWebhookEvent {
    const result = this.verifyAndParse(input);
    if (!result.ok) {
      throw result.error;
    }
    return result.event;
  }

  private verifyCurrentSignature(
    rawBody: Buffer,
    header: string,
  ): PaystackWebhookVerificationResult {
    if (this.signingSecrets.length === 0) {
      return failure(
        'missing_secret',
        'Paystack-Signature was provided but no signingSecrets are configured',
      );
    }

    const parsed = parsePaystackSignatureHeader(header);
    if (!parsed) {
      return failure('malformed_signature', 'Malformed Paystack-Signature header');
    }

    const age = Math.abs(this.now() - parsed.timestamp);
    if (age > this.toleranceSeconds) {
      return failure(
        'expired_timestamp',
        `Paystack-Signature timestamp is outside the ${this.toleranceSeconds}s tolerance window`,
      );
    }

    for (const secret of this.signingSecrets) {
      const expected = hmacSha512(secret, [`${parsed.timestamp}.`, rawBody]);
      for (const entry of parsed.signatures) {
        if (safeEqualHex(expected, entry.hex)) {
          return {
            ok: true,
            scheme: 'paystack-signature',
            keyId: entry.keyId,
            timestamp: parsed.timestamp,
          };
        }
      }
    }

    return failure('invalid_signature', 'Paystack-Signature verification failed');
  }

  private verifyLegacySignature(
    rawBody: Buffer,
    signature: string,
  ): PaystackWebhookVerificationResult {
    if (this.legacySecretKey === undefined) {
      return failure(
        'missing_secret',
        'Legacy X-Paystack-Signature was provided but legacySecretKey is not configured',
      );
    }

    const hex = signature.trim().toLowerCase();
    if (!/^[0-9a-f]{128}$/.test(hex)) {
      return failure('malformed_signature', 'Malformed X-Paystack-Signature header');
    }

    const expected = hmacSha512(this.legacySecretKey, [rawBody]);
    if (!safeEqualHex(expected, hex)) {
      return failure('invalid_signature', 'X-Paystack-Signature verification failed');
    }

    return {
      ok: true,
      scheme: 'legacy',
    };
  }
}

function normalizeRawBody(rawBody: Uint8Array | Buffer | string): Buffer {
  if (typeof rawBody === 'string') {
    return Buffer.from(rawBody, 'utf8');
  }
  if (Buffer.isBuffer(rawBody)) {
    return rawBody;
  }
  return Buffer.from(rawBody);
}

function normalizeHeader(value: string | null | undefined): string | null {
  if (typeof value !== 'string') {
    return null;
  }
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function failure(
  code: PaystackWebhookVerificationError['webhookCode'],
  message: string,
): PaystackWebhookVerificationResult {
  return {
    ok: false,
    error: new PaystackWebhookVerificationError(message, code),
  };
}

function parseFailure(
  code: PaystackWebhookVerificationError['webhookCode'],
  message: string,
  cause?: unknown,
): PaystackWebhookVerifyAndParseResult {
  return {
    ok: false,
    error: new PaystackWebhookVerificationError(
      message,
      code,
      cause !== undefined ? { cause } : {},
    ),
  };
}
