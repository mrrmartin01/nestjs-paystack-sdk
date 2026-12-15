import type { RequestExecutor } from '../../http/request-executor.js';
import type { PaystackResponse } from '../../types/response.js';
import { encodePathSegment } from '../../utils/path.js';
import { TRANSFER_RECIPIENT_PATHS } from './transfer-recipient.constants.js';
import type {
  BulkCreateTransferRecipientData,
  BulkCreateTransferRecipientRequest,
  CreateTransferRecipientRequest,
  ListTransferRecipientsQuery,
  TransferRecipient,
  UpdateTransferRecipientRequest,
} from './transfer-recipient.types.js';

/**
 * Transfer Recipients API resource.
 * @see https://paystack.com/docs/api/transfer-recipient/
 */
export class TransferRecipientResource {
  constructor(private readonly executor: RequestExecutor) {}

  /** Create a transfer recipient. */
  create(body: CreateTransferRecipientRequest): Promise<PaystackResponse<TransferRecipient>> {
    return this.executor.execute({
      method: 'POST',
      path: TRANSFER_RECIPIENT_PATHS.create,
      body,
    });
  }

  /** Create multiple transfer recipients in a batch. */
  bulkCreate(
    body: BulkCreateTransferRecipientRequest,
  ): Promise<PaystackResponse<BulkCreateTransferRecipientData>> {
    return this.executor.execute({
      method: 'POST',
      path: TRANSFER_RECIPIENT_PATHS.bulk,
      body,
    });
  }

  /** List transfer recipients. */
  list(query?: ListTransferRecipientsQuery): Promise<PaystackResponse<TransferRecipient[]>> {
    return this.executor.execute({
      method: 'GET',
      path: TRANSFER_RECIPIENT_PATHS.list,
      ...(query !== undefined ? { query: query as Record<string, unknown> } : {}),
    });
  }

  /** Fetch a transfer recipient by ID or code. */
  fetch(idOrCode: string | number): Promise<PaystackResponse<TransferRecipient>> {
    return this.executor.execute({
      method: 'GET',
      path: TRANSFER_RECIPIENT_PATHS.fetch(encodePathSegment(idOrCode)),
    });
  }

  /** Update a transfer recipient. */
  update(
    idOrCode: string | number,
    body: UpdateTransferRecipientRequest,
  ): Promise<PaystackResponse<TransferRecipient>> {
    return this.executor.execute({
      method: 'PUT',
      path: TRANSFER_RECIPIENT_PATHS.update(encodePathSegment(idOrCode)),
      body,
    });
  }

  /** Deactivate a transfer recipient. */
  delete(idOrCode: string | number): Promise<PaystackResponse<unknown>> {
    return this.executor.execute({
      method: 'DELETE',
      path: TRANSFER_RECIPIENT_PATHS.delete(encodePathSegment(idOrCode)),
    });
  }
}
