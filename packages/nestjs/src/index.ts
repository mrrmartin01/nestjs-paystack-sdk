/**
 * @mrrmartin01/nestjs-paystack
 *
 * Native NestJS integration for the Paystack SDK.
 */

export const NESTJS_PAYSTACK_VERSION = '0.1.0' as const;
export const PACKAGE_NAME = '@mrrmartin01/nestjs-paystack' as const;

export {
  PACKAGE_NAME as PAYSTACK_CORE_PACKAGE_NAME,
  PAYSTACK_CORE_VERSION,
} from '@mrrmartin01/paystack-core';

export {
  PAYSTACK_CLIENT,
  PAYSTACK_HTTP_ADAPTER,
  PAYSTACK_OPTIONS,
  PAYSTACK_WEBHOOK_EVENT,
  PAYSTACK_WEBHOOK_OPTIONS,
  PAYSTACK_WEBHOOK_VERIFIER,
} from './constants.js';
export { toClientOptions } from './config/to-client-options.js';
export { PaystackEvent } from './decorators/paystack-event.decorator.js';
export { PaystackWebhook } from './decorators/paystack-webhook.decorator.js';
export { PaystackWebhookGuard } from './guards/paystack-webhook.guard.js';
export type {
  PaystackModuleAsyncOptions,
  PaystackModuleOptions,
  PaystackOptionsFactory,
  PaystackWebhookModuleOptions,
} from './interfaces/paystack-module-options.js';
export { PaystackModule } from './module/paystack.module.js';
export { PaystackService } from './services/paystack.service.js';
export { PaystackWebhookService } from './webhooks/paystack-webhook.service.js';
export { getHeader, getRawBody, type PaystackWebhookRequest } from './webhooks/raw-body.js';
