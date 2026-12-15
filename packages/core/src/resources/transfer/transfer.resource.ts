import type { RequestExecutor } from '../../http/request-executor.js';
import type { PaystackResponse } from '../../types/response.js';
import { encodePathSegment } from '../../utils/path.js';
import { TRANSFER_PATHS } from './transfer.constants.js';
import type {
  BulkTransferResult,
  FinalizeTransferRequest,
  InitiateBulkTransferRequest,
  InitiateTransferRequest,
  ListTransfersQuery,
  Transfer,
} from './transfer.types.js';

/**
 * Transfers API resource.
 * @see https://paystack.com/docs/api/transfer/
 */
export class TransferResource {
  constructor(private readonly executor: RequestExecutor) {}

  /** Send money to a transfer recipient. */
  initiate(body: InitiateTransferRequest): Promise<PaystackResponse<Transfer>> {
    return this.executor.execute({
      method: 'POST',
      path: TRANSFER_PATHS.initiate,
      body,
    });
  }

  /** Finalize an initiated transfer that requires OTP. */
  finalize(body: FinalizeTransferRequest): Promise<PaystackResponse<Transfer>> {
    return this.executor.execute({
      method: 'POST',
      path: TRANSFER_PATHS.finalize,
      body,
    });
  }

  /** Batch multiple transfers in a single request. */
  bulk(body: InitiateBulkTransferRequest): Promise<PaystackResponse<BulkTransferResult[]>> {
    return this.executor.execute({
      method: 'POST',
      path: TRANSFER_PATHS.bulk,
      body,
    });
  }

  /** List transfers on your integration. */
  list(query?: ListTransfersQuery): Promise<PaystackResponse<Transfer[]>> {
    return this.executor.execute({
      method: 'GET',
      path: TRANSFER_PATHS.list,
      ...(query !== undefined ? { query: query as Record<string, unknown> } : {}),
    });
  }

  /** Fetch a transfer by ID or code. */
  fetch(idOrCode: string | number): Promise<PaystackResponse<Transfer>> {
    return this.executor.execute({
      method: 'GET',
      path: TRANSFER_PATHS.fetch(encodePathSegment(idOrCode)),
    });
  }

  /** Verify a transfer by reference. */
  verify(reference: string): Promise<PaystackResponse<Transfer>> {
    return this.executor.execute({
      method: 'GET',
      path: TRANSFER_PATHS.verify(encodePathSegment(reference)),
    });
  }
}
