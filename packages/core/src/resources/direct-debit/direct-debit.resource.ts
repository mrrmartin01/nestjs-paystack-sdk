import type { PaystackResponse } from '../../types/response.js';
import { BaseResource } from '../base-resource.js';
import type {
  ListMandateAuthorizationsQuery,
  DirectDebitMandateAuthorization,
  TriggerActivationChargeRequest,
} from './direct-debit.types.js';

/**
 * Direct Debit API resource.
 * @see https://paystack.com/docs/api/direct-debit/
 */
export class DirectDebitResource extends BaseResource {
  /** Trigger an activation charge on pending mandates. */
  triggerActivationCharge(
    body: TriggerActivationChargeRequest,
  ): Promise<PaystackResponse<unknown>> {
    return this.put<unknown>('/directdebit/activation-charge', body);
  }

  /** List mandate authorizations. */
  listMandateAuthorizations(
    query?: ListMandateAuthorizationsQuery,
  ): Promise<PaystackResponse<DirectDebitMandateAuthorization[]>> {
    return this.get<DirectDebitMandateAuthorization[]>(
      '/directdebit/mandate-authorizations',
      query as Record<string, unknown> | undefined,
    );
  }
}
