import { Inject, Injectable } from '@nestjs/common';
import {
  type PaystackWebhookEvent,
  type PaystackWebhookVerificationResult,
  type PaystackWebhookVerifyAndParseResult,
  type PaystackWebhookVerifyInput,
  type PaystackWebhookVerifier,
} from '@mrrmartin01/paystack-core';
import { PAYSTACK_WEBHOOK_VERIFIER } from '../constants.js';

/**
 * NestJS wrapper around {@link PaystackWebhookVerifier}.
 */
@Injectable()
export class PaystackWebhookService {
  constructor(
    @Inject(PAYSTACK_WEBHOOK_VERIFIER)
    private readonly verifier: PaystackWebhookVerifier,
  ) {}

  verify(input: PaystackWebhookVerifyInput): PaystackWebhookVerificationResult {
    return this.verifier.verify(input);
  }

  verifyAndParse(input: PaystackWebhookVerifyInput): PaystackWebhookVerifyAndParseResult {
    return this.verifier.verifyAndParse(input);
  }

  verifyOrThrow(input: PaystackWebhookVerifyInput): PaystackWebhookEvent {
    return this.verifier.verifyOrThrow(input);
  }
}
