import type { PaystackResponse } from '../../types/response.js';
import { encodePathSegment } from '../../utils/path.js';
import { BaseResource } from '../base-resource.js';
import type {
  AssignDedicatedVirtualAccountRequest,
  CreateDedicatedVirtualAccountRequest,
  DedicatedVirtualAccount,
  DedicatedVirtualAccountProvider,
  ListDedicatedVirtualAccountsQuery,
  RemoveDedicatedVirtualAccountSplitRequest,
  RequeryDedicatedVirtualAccountQuery,
  SplitDedicatedVirtualAccountRequest,
} from './dedicated-virtual-account.types.js';

/**
 * Dedicated Virtual Accounts API resource.
 * @see https://paystack.com/docs/api/dedicated-virtual-account/
 */
export class DedicatedVirtualAccountResource extends BaseResource {
  /** Create a dedicated virtual account for an existing customer. */
  create(
    body: CreateDedicatedVirtualAccountRequest,
  ): Promise<PaystackResponse<DedicatedVirtualAccount>> {
    return this.post<DedicatedVirtualAccount>('/dedicated_account', body);
  }

  /** Create a customer, validate them, and assign a dedicated virtual account. */
  assign(
    body: AssignDedicatedVirtualAccountRequest,
  ): Promise<PaystackResponse<DedicatedVirtualAccount>> {
    return this.post<DedicatedVirtualAccount>('/dedicated_account/assign', body);
  }

  /** List dedicated virtual accounts. */
  list(
    query?: ListDedicatedVirtualAccountsQuery,
  ): Promise<PaystackResponse<DedicatedVirtualAccount[]>> {
    return this.get<DedicatedVirtualAccount[]>(
      '/dedicated_account',
      query as Record<string, unknown> | undefined,
    );
  }

  /** Fetch a dedicated virtual account by ID. */
  fetch(id: string | number): Promise<PaystackResponse<DedicatedVirtualAccount>> {
    return this.get<DedicatedVirtualAccount>(`/dedicated_account/${encodePathSegment(id)}`);
  }

  /** Requery a dedicated virtual account for new transactions. */
  requery(
    query: RequeryDedicatedVirtualAccountQuery,
  ): Promise<PaystackResponse<DedicatedVirtualAccount>> {
    return this.get<DedicatedVirtualAccount>(
      '/dedicated_account/requery',
      query as unknown as Record<string, unknown>,
    );
  }

  /** Deactivate a dedicated virtual account. */
  deactivate(id: string | number): Promise<PaystackResponse<DedicatedVirtualAccount>> {
    return this.delete<DedicatedVirtualAccount>(`/dedicated_account/${encodePathSegment(id)}`);
  }

  /** Split a dedicated virtual account transaction with one or more accounts. */
  split(
    body: SplitDedicatedVirtualAccountRequest,
  ): Promise<PaystackResponse<DedicatedVirtualAccount>> {
    return this.post<DedicatedVirtualAccount>('/dedicated_account/split', body);
  }

  /** Remove the split configuration from a dedicated virtual account. */
  removeSplit(
    body: RemoveDedicatedVirtualAccountSplitRequest,
  ): Promise<PaystackResponse<DedicatedVirtualAccount>> {
    return this.delete<DedicatedVirtualAccount>('/dedicated_account/split', body);
  }

  /** Fetch bank providers available for dedicated virtual accounts. */
  fetchBankProviders(): Promise<PaystackResponse<DedicatedVirtualAccountProvider[]>> {
    return this.get<DedicatedVirtualAccountProvider[]>('/dedicated_account/available_providers');
  }
}
