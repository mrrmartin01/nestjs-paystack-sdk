/**
 * @mrrmartin01/paystack-core
 *
 * Independent Paystack REST API SDK for Node.js and Bun.
 */

export const PAYSTACK_CORE_VERSION = '0.1.0' as const;
export const PACKAGE_NAME = '@mrrmartin01/paystack-core' as const;

export { PaystackClient, DEFAULT_BASE_URL, DEFAULT_TIMEOUT_MS } from './client/paystack-client.js';
export type { PaystackOptions, ResolvedPaystackOptions } from './config/options.js';
export { resolvePaystackOptions } from './config/validate.js';
export {
  PaystackApiError,
  PaystackAuthenticationError,
  PaystackError,
  type PaystackErrorOptions,
  PaystackNetworkError,
  PaystackRateLimitError,
  PaystackResponseError,
  PaystackTimeoutError,
  PaystackValidationError,
} from './errors/index.js';
export {
  AxiosAdapter,
  type AxiosCompatibleClient,
  FetchAdapter,
  type FetchAdapterOptions,
  type HttpAdapter,
  type HttpMethod,
  type HttpRequest,
  type HttpResponse,
  appendQuery,
  serializeQuery,
  type PaystackRequestInit,
  RequestExecutor,
  isPaystackResponseEnvelope,
} from './http/index.js';
export * from './resources/index.js';
export type {
  ChargeBearer,
  CursorPaginationMeta,
  OffsetPaginationMeta,
  PaginationQuery,
  PaymentChannel,
  PaystackAmount,
  PaystackAuthorization,
  PaystackCurrency,
  PaystackCustomerSummary,
  PaystackMetadata,
} from './types/common.js';
export type { PaystackResponse } from './types/response.js';
export { encodePathSegment } from './utils/path.js';
export { REDACTED, redactHeaders, redactSecretInText, redactValue } from './utils/redact.js';
export {
  DEFAULT_WEBHOOK_TOLERANCE_SECONDS,
  hmacSha512,
  parsePaystackSignatureHeader,
  PaystackWebhookVerificationError,
  PaystackWebhookVerifier,
  safeEqual,
  safeEqualHex,
  type ParsedPaystackSignature,
  type PaystackWebhookErrorCode,
  type PaystackWebhookEvent,
  type PaystackWebhookEventName,
  type PaystackWebhookVerificationFailure,
  type PaystackWebhookVerificationResult,
  type PaystackWebhookVerificationSuccess,
  type PaystackWebhookVerifierOptions,
  type PaystackWebhookVerifyAndParseResult,
  type PaystackWebhookVerifyInput,
} from './webhooks/index.js';
