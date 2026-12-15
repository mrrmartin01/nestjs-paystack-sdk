import type { Provider } from '@nestjs/common';
import {
  type HttpAdapter,
  PaystackClient,
  type PaystackOptions,
  PaystackWebhookVerifier,
} from '@mrrmartin01/paystack-core';
import { toClientOptions } from '../config/to-client-options.js';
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
  PaystackOptionsFactory,
  PaystackWebhookModuleOptions,
} from '../interfaces/paystack-module-options.js';
import { PaystackWebhookGuard } from '../guards/paystack-webhook.guard.js';
import { PaystackService } from '../services/paystack.service.js';
import { PaystackWebhookService } from '../webhooks/paystack-webhook.service.js';

export function createPaystackProviders(options: PaystackModuleOptions): Provider[] {
  const clientOptions = toClientOptions(options);
  const webhookOptions = options.webhook ?? {};
  const client = new PaystackClient(clientOptions);
  const verifier = createVerifier(clientOptions, webhookOptions);

  return [
    {
      provide: PAYSTACK_OPTIONS,
      useValue: clientOptions,
    },
    {
      provide: PAYSTACK_WEBHOOK_OPTIONS,
      useValue: webhookOptions,
    },
    {
      provide: PAYSTACK_HTTP_ADAPTER,
      useValue: clientOptions.adapter,
    },
    {
      provide: PAYSTACK_CLIENT,
      useValue: client,
    },
    {
      provide: PAYSTACK_WEBHOOK_VERIFIER,
      useValue: verifier,
    },
    PaystackService,
    PaystackWebhookService,
    PaystackWebhookGuard,
  ];
}

export function createPaystackAsyncProviders(options: PaystackModuleAsyncOptions): Provider[] {
  return [
    createAsyncOptionsProvider(options),
    createAsyncWebhookOptionsProvider(options),
    {
      provide: PAYSTACK_HTTP_ADAPTER,
      useFactory: (opts: PaystackOptions): HttpAdapter | undefined => opts.adapter,
      inject: [PAYSTACK_OPTIONS],
    },
    {
      provide: PAYSTACK_CLIENT,
      useFactory: (opts: PaystackOptions) => new PaystackClient(opts),
      inject: [PAYSTACK_OPTIONS],
    },
    {
      provide: PAYSTACK_WEBHOOK_VERIFIER,
      useFactory: (clientOpts: PaystackOptions, webhookOpts: PaystackWebhookModuleOptions) =>
        createVerifier(clientOpts, webhookOpts),
      inject: [PAYSTACK_OPTIONS, PAYSTACK_WEBHOOK_OPTIONS],
    },
    PaystackService,
    PaystackWebhookService,
    PaystackWebhookGuard,
    ...(options.useClass ? [{ provide: options.useClass, useClass: options.useClass }] : []),
  ];
}

function createAsyncOptionsProvider(options: PaystackModuleAsyncOptions): Provider {
  if (options.useFactory) {
    return {
      provide: PAYSTACK_OPTIONS,
      useFactory: async (...args: unknown[]) => {
        const resolved = await options.useFactory!(...args);
        return toClientOptions(resolved);
      },
      inject: options.inject ?? [],
    };
  }

  if (options.useExisting) {
    return {
      provide: PAYSTACK_OPTIONS,
      useFactory: async (factory: PaystackOptionsFactory) =>
        toClientOptions(await factory.createPaystackOptions()),
      inject: [options.useExisting],
    };
  }

  if (options.useClass) {
    return {
      provide: PAYSTACK_OPTIONS,
      useFactory: async (factory: PaystackOptionsFactory) =>
        toClientOptions(await factory.createPaystackOptions()),
      inject: [options.useClass],
    };
  }

  throw new Error(
    'Invalid PaystackModule.forRootAsync configuration. Provide useFactory, useClass, or useExisting.',
  );
}

function createAsyncWebhookOptionsProvider(options: PaystackModuleAsyncOptions): Provider {
  if (options.useFactory) {
    return {
      provide: PAYSTACK_WEBHOOK_OPTIONS,
      useFactory: async (...args: unknown[]) => {
        const resolved = await options.useFactory!(...args);
        return resolved.webhook ?? {};
      },
      inject: options.inject ?? [],
    };
  }

  if (options.useExisting) {
    return {
      provide: PAYSTACK_WEBHOOK_OPTIONS,
      useFactory: async (factory: PaystackOptionsFactory) =>
        (await factory.createPaystackOptions()).webhook ?? {},
      inject: [options.useExisting],
    };
  }

  if (options.useClass) {
    return {
      provide: PAYSTACK_WEBHOOK_OPTIONS,
      useFactory: async (factory: PaystackOptionsFactory) =>
        (await factory.createPaystackOptions()).webhook ?? {},
      inject: [options.useClass],
    };
  }

  throw new Error(
    'Invalid PaystackModule.forRootAsync configuration. Provide useFactory, useClass, or useExisting.',
  );
}

function createVerifier(
  clientOptions: PaystackOptions,
  webhookOptions: PaystackWebhookModuleOptions,
): PaystackWebhookVerifier {
  const enableLegacy = webhookOptions.enableLegacySignature !== false;
  const legacySecretKey =
    webhookOptions.legacySecretKey ?? (enableLegacy ? clientOptions.secretKey : undefined);

  const verifierOptions: {
    signingSecrets?: string[];
    legacySecretKey?: string;
    toleranceSeconds?: number;
  } = {
    signingSecrets: webhookOptions.signingSecrets ?? [],
  };

  if (legacySecretKey !== undefined) {
    verifierOptions.legacySecretKey = legacySecretKey;
  }

  if (webhookOptions.toleranceSeconds !== undefined) {
    verifierOptions.toleranceSeconds = webhookOptions.toleranceSeconds;
  }

  return new PaystackWebhookVerifier(verifierOptions);
}
