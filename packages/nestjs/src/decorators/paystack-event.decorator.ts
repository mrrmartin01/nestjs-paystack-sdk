import { createParamDecorator, type ExecutionContext } from '@nestjs/common';
import type { PaystackWebhookEvent } from '@mrrmartin01/paystack-core';
import { PAYSTACK_WEBHOOK_EVENT } from '../constants.js';
import type { PaystackWebhookRequest } from '../webhooks/raw-body.js';

/**
 * Injects the verified Paystack webhook event from the request.
 * Requires {@link PaystackWebhook} / {@link PaystackWebhookGuard}.
 */
export const PaystackEvent = createParamDecorator(
  (_data: unknown, context: ExecutionContext): PaystackWebhookEvent => {
    const request = context.switchToHttp().getRequest<PaystackWebhookRequest>();
    const event =
      request.paystackEvent ?? (request as Record<string, unknown>)[PAYSTACK_WEBHOOK_EVENT];

    if (!event) {
      throw new Error(
        'Paystack webhook event is missing. Apply @PaystackWebhook() / PaystackWebhookGuard before @PaystackEvent().',
      );
    }

    return event as PaystackWebhookEvent;
  },
);
