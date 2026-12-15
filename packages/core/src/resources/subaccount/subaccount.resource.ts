import type { PaystackResponse } from '../../types/response.js';
import { encodePathSegment } from '../../utils/path.js';
import { BaseResource } from '../base-resource.js';
import type {
  CreateSubaccountRequest,
  ListSubaccountsQuery,
  Subaccount,
  UpdateSubaccountRequest,
} from './subaccount.types.js';

/**
 * Subaccounts API resource.
 * @see https://paystack.com/docs/api/subaccount/
 */
export class SubaccountResource extends BaseResource {
  /** Create a subaccount. */
  create(body: CreateSubaccountRequest): Promise<PaystackResponse<Subaccount>> {
    return this.post<Subaccount>('/subaccount', body);
  }

  /** List subaccounts. */
  list(query?: ListSubaccountsQuery): Promise<PaystackResponse<Subaccount[]>> {
    return this.get<Subaccount[]>('/subaccount', query as Record<string, unknown> | undefined);
  }

  /** Fetch a subaccount by ID or code. */
  fetch(idOrCode: string | number): Promise<PaystackResponse<Subaccount>> {
    return this.get<Subaccount>(`/subaccount/${encodePathSegment(idOrCode)}`);
  }

  /** Update a subaccount. */
  update(
    idOrCode: string | number,
    body: UpdateSubaccountRequest,
  ): Promise<PaystackResponse<Subaccount>> {
    return this.put<Subaccount>(`/subaccount/${encodePathSegment(idOrCode)}`, body);
  }
}
