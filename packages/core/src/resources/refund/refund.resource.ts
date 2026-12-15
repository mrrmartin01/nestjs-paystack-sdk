import type { RequestExecutor } from '../../http/request-executor.js';
import type { PaystackResponse } from '../../types/response.js';
import { encodePathSegment } from '../../utils/path.js';
import { REFUND_PATHS } from './refund.constants.js';
import type {
  CreateRefundRequest,
  ListRefundsQuery,
  Refund,
  RetryRefundRequest,
} from './refund.types.js';

/**
 * Refunds API resource.
 * @see https://paystack.com/docs/api/refund/
 */
export class RefundResource {
  constructor(private readonly executor: RequestExecutor) {}

  /** Initiate a refund. */
  create(body: CreateRefundRequest): Promise<PaystackResponse<Refund>> {
    return this.executor.execute({
      method: 'POST',
      path: REFUND_PATHS.create,
      body,
    });
  }

  /** Retry a refund that needs customer bank details. */
  retry(id: string | number, body: RetryRefundRequest): Promise<PaystackResponse<Refund>> {
    return this.executor.execute({
      method: 'POST',
      path: REFUND_PATHS.retry(encodePathSegment(id)),
      body,
    });
  }

  /** List refunds on your integration. */
  list(query?: ListRefundsQuery): Promise<PaystackResponse<Refund[]>> {
    return this.executor.execute({
      method: 'GET',
      path: REFUND_PATHS.list,
      ...(query !== undefined ? { query: query as Record<string, unknown> } : {}),
    });
  }

  /** Get details of a refund. */
  fetch(id: string | number): Promise<PaystackResponse<Refund>> {
    return this.executor.execute({
      method: 'GET',
      path: REFUND_PATHS.fetch(encodePathSegment(id)),
    });
  }
}
