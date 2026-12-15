import type { PaystackResponse } from '../../types/response.js';
import { encodePathSegment } from '../../utils/path.js';
import { BaseResource } from '../base-resource.js';
import type {
  BulkChargeBatch,
  BulkChargeBatchCharge,
  InitiateBulkChargeRequest,
  ListBulkChargeBatchChargesQuery,
  ListBulkChargeBatchesQuery,
} from './bulk-charge.types.js';

/**
 * Bulk Charges API resource.
 * @see https://paystack.com/docs/api/bulk-charge/
 */
export class BulkChargeResource extends BaseResource {
  /** Initiate a bulk charge batch. The request body is the array of charges. */
  initiate(body: InitiateBulkChargeRequest): Promise<PaystackResponse<BulkChargeBatch>> {
    return this.post<BulkChargeBatch>('/bulkcharge', body);
  }

  /** List bulk charge batches. */
  list(query?: ListBulkChargeBatchesQuery): Promise<PaystackResponse<BulkChargeBatch[]>> {
    return this.get<BulkChargeBatch[]>('/bulkcharge', query as Record<string, unknown> | undefined);
  }

  /** Fetch a bulk charge batch by ID or code. */
  fetch(idOrCode: string | number): Promise<PaystackResponse<BulkChargeBatch>> {
    return this.get<BulkChargeBatch>(`/bulkcharge/${encodePathSegment(idOrCode)}`);
  }

  /** Fetch the charges in a bulk charge batch. */
  fetchCharges(
    idOrCode: string | number,
    query?: ListBulkChargeBatchChargesQuery,
  ): Promise<PaystackResponse<BulkChargeBatchCharge[]>> {
    return this.get<BulkChargeBatchCharge[]>(
      `/bulkcharge/${encodePathSegment(idOrCode)}/charges`,
      query as Record<string, unknown> | undefined,
    );
  }

  /** Pause processing of a bulk charge batch. */
  pause(batchCode: string): Promise<PaystackResponse<unknown>> {
    return this.get<unknown>(`/bulkcharge/pause/${encodePathSegment(batchCode)}`);
  }

  /** Resume processing of a paused bulk charge batch. */
  resume(batchCode: string): Promise<PaystackResponse<unknown>> {
    return this.get<unknown>(`/bulkcharge/resume/${encodePathSegment(batchCode)}`);
  }
}
