import { applyDecorators, UseGuards } from '@nestjs/common';
import { PaystackWebhookGuard } from '../guards/paystack-webhook.guard.js';

/**
 * Applies {@link PaystackWebhookGuard} to a controller route.
 */
export function PaystackWebhook(): MethodDecorator & ClassDecorator {
  return applyDecorators(UseGuards(PaystackWebhookGuard));
}
