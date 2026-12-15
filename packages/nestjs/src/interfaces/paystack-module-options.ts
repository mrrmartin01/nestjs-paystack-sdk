import type {
  InjectionToken,
  ModuleMetadata,
  OptionalFactoryDependency,
  Type,
} from '@nestjs/common';
import type { PaystackOptions } from '@mrrmartin01/paystack-core';

/**
 * Webhook verification settings for NestJS integration.
 */
export interface PaystackWebhookModuleOptions {
  /** Current-scheme signing secrets (`whsec_...`), including rotated secrets. */
  signingSecrets?: string[];
  /**
   * Secret used for deprecated `X-Paystack-Signature`.
   * When omitted and {@link enableLegacySignature} is not `false`, defaults to the
   * module API `secretKey`.
   */
  legacySecretKey?: string;
  /**
   * When `false`, do not fall back to the module API `secretKey` for legacy HMAC.
   * Explicit {@link legacySecretKey} is still honored. Defaults to `true`.
   */
  enableLegacySignature?: boolean;
  /** Timestamp tolerance in seconds. Defaults to 300. */
  toleranceSeconds?: number;
}

/**
 * Synchronous module options. Extends Core options with Nest registration flags.
 */
export interface PaystackModuleOptions extends PaystackOptions {
  /** Register the module as global. Defaults to `false`. */
  isGlobal?: boolean;
  /** Webhook verification configuration. */
  webhook?: PaystackWebhookModuleOptions;
}

/**
 * Factory used by `forRootAsync({ useClass | useExisting })`.
 */
export interface PaystackOptionsFactory {
  createPaystackOptions():
    Promise<Omit<PaystackModuleOptions, 'isGlobal'>> | Omit<PaystackModuleOptions, 'isGlobal'>;
}

/**
 * Asynchronous module registration options.
 */
export interface PaystackModuleAsyncOptions extends Pick<ModuleMetadata, 'imports'> {
  /** Register the module as global. Defaults to `false`. */
  isGlobal?: boolean;
  useExisting?: Type<PaystackOptionsFactory>;
  useClass?: Type<PaystackOptionsFactory>;
  /**
   * Factory signature mirrors Nest `FactoryProvider` so injected tokens can be
   * typed at the call site (`(...args: any[])`).
   */
  useFactory?: (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- Nest factory inject typing
    ...args: any[]
  ) => Promise<Omit<PaystackModuleOptions, 'isGlobal'>> | Omit<PaystackModuleOptions, 'isGlobal'>;
  inject?: Array<InjectionToken | OptionalFactoryDependency>;
}
