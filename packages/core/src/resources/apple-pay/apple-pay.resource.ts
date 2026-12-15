import type { PaystackResponse } from '../../types/response.js';
import { BaseResource } from '../base-resource.js';
import type {
  ApplePayDomains,
  ListApplePayDomainsQuery,
  RegisterApplePayDomainRequest,
  UnregisterApplePayDomainRequest,
} from './apple-pay.types.js';

/**
 * Apple Pay API resource.
 * @see https://paystack.com/docs/api/apple-pay/
 */
export class ApplePayResource extends BaseResource {
  /** Register a top-level domain or subdomain for Apple Pay. */
  registerDomain(body: RegisterApplePayDomainRequest): Promise<PaystackResponse<unknown>> {
    return this.post<unknown>('/apple-pay/domain', body);
  }

  /** List domains registered on your integration. */
  listDomains(query?: ListApplePayDomainsQuery): Promise<PaystackResponse<ApplePayDomains>> {
    return this.get<ApplePayDomains>(
      '/apple-pay/domain',
      query as Record<string, unknown> | undefined,
    );
  }

  /** Unregister a domain from Apple Pay. */
  unregisterDomain(body: UnregisterApplePayDomainRequest): Promise<PaystackResponse<unknown>> {
    return this.delete<unknown>('/apple-pay/domain', body);
  }
}
