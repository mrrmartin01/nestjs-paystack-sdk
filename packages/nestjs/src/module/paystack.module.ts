import { type DynamicModule, Module } from '@nestjs/common';
import {
  PAYSTACK_CLIENT,
  PAYSTACK_HTTP_ADAPTER,
  PAYSTACK_OPTIONS,
  PAYSTACK_WEBHOOK_OPTIONS,
  PAYSTACK_WEBHOOK_VERIFIER,
} from '../constants.js';
import type {
  PaystackModuleAsyncOptions,
  PaystackModuleOptions,
} from '../interfaces/paystack-module-options.js';
import {
  createPaystackAsyncProviders,
  createPaystackProviders,
} from '../providers/paystack.providers.js';
import { PaystackWebhookGuard } from '../guards/paystack-webhook.guard.js';
import { PaystackService } from '../services/paystack.service.js';
import { PaystackWebhookService } from '../webhooks/paystack-webhook.service.js';

/**
 * NestJS dynamic module for Paystack Core.
 */
@Module({})
export class PaystackModule {
  /**
   * Synchronously configure the Paystack SDK.
   */
  static forRoot(options: PaystackModuleOptions): DynamicModule {
    const providers = createPaystackProviders(options);

    return {
      module: PaystackModule,
      global: options.isGlobal === true,
      providers,
      exports: [
        PaystackService,
        PaystackWebhookService,
        PaystackWebhookGuard,
        PAYSTACK_CLIENT,
        PAYSTACK_OPTIONS,
        PAYSTACK_HTTP_ADAPTER,
        PAYSTACK_WEBHOOK_OPTIONS,
        PAYSTACK_WEBHOOK_VERIFIER,
      ],
    };
  }

  /**
   * Asynchronously configure the Paystack SDK (`useFactory`, `useClass`, or `useExisting`).
   */
  static forRootAsync(options: PaystackModuleAsyncOptions): DynamicModule {
    const providers = createPaystackAsyncProviders(options);

    return {
      module: PaystackModule,
      global: options.isGlobal === true,
      imports: options.imports ?? [],
      providers,
      exports: [
        PaystackService,
        PaystackWebhookService,
        PaystackWebhookGuard,
        PAYSTACK_CLIENT,
        PAYSTACK_OPTIONS,
        PAYSTACK_HTTP_ADAPTER,
        PAYSTACK_WEBHOOK_OPTIONS,
        PAYSTACK_WEBHOOK_VERIFIER,
      ],
    };
  }
}
