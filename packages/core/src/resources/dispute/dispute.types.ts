import type { PaginationQuery } from '../../types/common.js';

export interface ListDisputesQuery extends PaginationQuery {
  transaction?: string | number;
  status?:
    | 'awaiting-merchant-feedback'
    | 'awaiting-bank-feedback'
    | 'pending'
    | 'resolved'
    | (string & {});
}

export type ExportDisputesQuery = ListDisputesQuery;

export interface UpdateDisputeRequest {
  refund_amount: number;
  uploaded_filename?: string;
}

export interface AddDisputeEvidenceRequest {
  customer_email: string;
  customer_name: string;
  customer_phone: string;
  service_details: string;
  delivery_address?: string;
  delivery_date?: string;
}

export interface GetDisputeUploadUrlQuery {
  upload_filename: string;
}

export interface ResolveDisputeRequest {
  resolution: 'merchant-accepted' | 'declined' | (string & {});
  message: string;
  refund_amount: number;
  uploaded_filename: string;
  evidence?: number;
}

export interface Dispute {
  id?: number;
  refund_amount?: number | null;
  currency?: string | null;
  status?: string;
  resolution?: string | null;
  domain?: string;
  transaction?: number | Record<string, unknown>;
  category?: string | null;
  customer?: Record<string, unknown>;
  bin?: string | null;
  last4?: string | null;
  dueAt?: string | null;
  resolvedAt?: string | null;
  evidence?: Record<string, unknown> | null;
  attachments?: string | null;
  note?: string | null;
  history?: unknown[];
  messages?: unknown[];
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
}

export interface DisputeUploadUrl {
  signedUrl?: string;
  fileName?: string;
  [key: string]: unknown;
}

export interface DisputeEvidence {
  id?: number;
  customer_email?: string;
  customer_name?: string;
  customer_phone?: string;
  service_details?: string;
  delivery_address?: string | null;
  dispute?: number;
  [key: string]: unknown;
}
