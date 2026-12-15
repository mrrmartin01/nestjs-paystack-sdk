import type { PaystackResponse } from '../../types/response.js';
import { encodePathSegment } from '../../utils/path.js';
import { BaseResource } from '../base-resource.js';
import type {
  AddSplitSubaccountRequest,
  CreateSplitRequest,
  ListSplitsQuery,
  RemoveSplitSubaccountRequest,
  Split,
  UpdateSplitRequest,
} from './split.types.js';

/**
 * Transaction Splits API resource.
 * @see https://paystack.com/docs/api/split/
 */
export class SplitResource extends BaseResource {
  /** Create a split payment on your integration. */
  create(body: CreateSplitRequest): Promise<PaystackResponse<Split>> {
    return this.post<Split>('/split', body);
  }

  /** List the transaction splits available on your integration. */
  list(query?: ListSplitsQuery): Promise<PaystackResponse<Split[]>> {
    return this.get<Split[]>('/split', query as Record<string, unknown> | undefined);
  }

  /** Get details of a split on your integration. */
  fetch(id: string | number): Promise<PaystackResponse<Split>> {
    return this.get<Split>(`/split/${encodePathSegment(id)}`);
  }

  /** Update a transaction split. */
  update(id: string | number, body: UpdateSplitRequest): Promise<PaystackResponse<Split>> {
    return this.put<Split>(`/split/${encodePathSegment(id)}`, body);
  }

  /** Add a subaccount to a transaction split, or update its share. */
  addSubaccount(
    id: string | number,
    body: AddSplitSubaccountRequest,
  ): Promise<PaystackResponse<Split>> {
    return this.post<Split>(`/split/${encodePathSegment(id)}/subaccount/add`, body);
  }

  /** Remove a subaccount from a transaction split. */
  removeSubaccount(
    id: string | number,
    body: RemoveSplitSubaccountRequest,
  ): Promise<PaystackResponse<unknown>> {
    return this.post<unknown>(`/split/${encodePathSegment(id)}/subaccount/remove`, body);
  }
}
