import type { PaystackResponse } from '../../types/response.js';
import { encodePathSegment } from '../../utils/path.js';
import { BaseResource } from '../base-resource.js';
import type {
  ListSettlementsQuery,
  ListSettlementTransactionsQuery,
  Settlement,
  SettlementTransaction,
} from './settlement.types.js';

/**
 * Settlements API resource.
 * @see https://paystack.com/docs/api/settlement/
 */
export class SettlementResource extends BaseResource {
  /** List settlements made to your settlement accounts. */
  list(query?: ListSettlementsQuery): Promise<PaystackResponse<Settlement[]>> {
    return this.get<Settlement[]>('/settlement', query as Record<string, unknown> | undefined);
  }

  /** List the transactions in a particular settlement. */
  listTransactions(
    id: string | number,
    query?: ListSettlementTransactionsQuery,
  ): Promise<PaystackResponse<SettlementTransaction[]>> {
    return this.get<SettlementTransaction[]>(
      `/settlement/${encodePathSegment(id)}/transactions`,
      query as Record<string, unknown> | undefined,
    );
  }
}
