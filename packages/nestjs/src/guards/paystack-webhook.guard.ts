import {
  type CanActivate,
  type ExecutionContext,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { PaystackWebhookVerificationError } from '@mrrmartin01/paystack-core';
import { PAYSTACK_WEBHOOK_EVENT } from '../constants.js';
import { PaystackWebhookService } from '../webhooks/paystack-webhook.service.js';
import { getHeader, getRawBody, type PaystackWebhookRequest } from '../webhooks/raw-body.js';

/**
 * Verifies Paystack webhook signatures against raw request bytes.
 * Attaches the parsed event to `request.paystackEvent` on success.
 */
@Injectable()
export class PaystackWebhookGuard implements CanActivate {
  constructor(
    @Inject(PaystackWebhookService)
    private readonly webhooks: PaystackWebhookService,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<PaystackWebhookRequest>();

    try {
      const rawBody = getRawBody(request);
      const signature = getHeader(request, 'paystack-signature');
      const legacySignature = getHeader(request, 'x-paystack-signature');

      const event = this.webhooks.verifyOrThrow({
        rawBody,
        ...(signature !== undefined ? { signature } : {}),
        ...(legacySignature !== undefined ? { legacySignature } : {}),
      });

      request.paystackEvent = event;
      Object.assign(request, { [PAYSTACK_WEBHOOK_EVENT]: event });
      return true;
    } catch (error) {
      if (error instanceof PaystackWebhookVerificationError) {
        throw new UnauthorizedException(error.message);
      }
      if (error instanceof Error && error.message.includes('Missing raw webhook body')) {
        throw new UnauthorizedException(error.message);
      }
      throw error;
    }
  }
}
