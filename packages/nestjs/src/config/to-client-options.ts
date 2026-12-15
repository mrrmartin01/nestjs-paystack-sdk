import type { PaystackOptions } from '@mrrmartin01/paystack-core';
import type { PaystackModuleOptions } from '../interfaces/paystack-module-options.js';

/**
 * Strips Nest-only flags and returns Core {@link PaystackOptions}.
 */
export function toClientOptions(
  options: Omit<PaystackModuleOptions, 'isGlobal'> | PaystackModuleOptions,
): PaystackOptions {
  const clientOptions: PaystackOptions = {
    secretKey: options.secretKey,
  };

  if (options.baseUrl !== undefined) {
    clientOptions.baseUrl = options.baseUrl;
  }
  if (options.timeout !== undefined) {
    clientOptions.timeout = options.timeout;
  }
  if (options.adapter !== undefined) {
    clientOptions.adapter = options.adapter;
  }
  if (options.headers !== undefined) {
    clientOptions.headers = options.headers;
  }
  if (options.allowInsecureHttp !== undefined) {
    clientOptions.allowInsecureHttp = options.allowInsecureHttp;
  }

  return clientOptions;
}
