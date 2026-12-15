import type { PaystackResponse } from '../../types/response.js';
import { encodePathSegment } from '../../utils/path.js';
import { BaseResource } from '../base-resource.js';
import type {
  AddDisputeEvidenceRequest,
  Dispute,
  DisputeEvidence,
  DisputeUploadUrl,
  ExportDisputesQuery,
  GetDisputeUploadUrlQuery,
  ListDisputesQuery,
  ResolveDisputeRequest,
  UpdateDisputeRequest,
} from './dispute.types.js';

/**
 * Disputes API resource.
 * @see https://paystack.com/docs/api/dispute/
 */
export class DisputeResource extends BaseResource {
  /** List disputes filed against you. */
  list(query?: ListDisputesQuery): Promise<PaystackResponse<Dispute[]>> {
    return this.get<Dispute[]>('/dispute', query as Record<string, unknown> | undefined);
  }

  /** Fetch a dispute by ID. */
  fetch(id: string | number): Promise<PaystackResponse<Dispute>> {
    return this.get<Dispute>(`/dispute/${encodePathSegment(id)}`);
  }

  /** List disputes for a transaction. */
  listTransactionDisputes(transactionId: string | number): Promise<PaystackResponse<Dispute[]>> {
    return this.get<Dispute[]>(`/dispute/transaction/${encodePathSegment(transactionId)}`);
  }

  /** Update a dispute (refund amount, uploaded filename). */
  update(id: string | number, body: UpdateDisputeRequest): Promise<PaystackResponse<Dispute>> {
    return this.put<Dispute>(`/dispute/${encodePathSegment(id)}`, body);
  }

  /** Provide evidence for a dispute. */
  addEvidence(
    id: string | number,
    body: AddDisputeEvidenceRequest,
  ): Promise<PaystackResponse<DisputeEvidence>> {
    return this.post<DisputeEvidence>(`/dispute/${encodePathSegment(id)}/evidence`, body);
  }

  /** Get a signed URL for uploading dispute evidence. */
  getUploadUrl(
    id: string | number,
    query: GetDisputeUploadUrlQuery,
  ): Promise<PaystackResponse<DisputeUploadUrl>> {
    return this.get<DisputeUploadUrl>(
      `/dispute/${encodePathSegment(id)}/upload_url`,
      query as unknown as Record<string, unknown>,
    );
  }

  /** Resolve a dispute. */
  resolve(id: string | number, body: ResolveDisputeRequest): Promise<PaystackResponse<Dispute>> {
    return this.put<Dispute>(`/dispute/${encodePathSegment(id)}/resolve`, body);
  }

  /** Export disputes. */
  export(query?: ExportDisputesQuery): Promise<PaystackResponse<unknown>> {
    return this.get<unknown>('/dispute/export', query as Record<string, unknown> | undefined);
  }
}
