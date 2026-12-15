import type { PaginationQuery, PaystackCurrency } from '../../types/common.js';
import type { TransferRecipient } from '../transfer-recipient/transfer-recipient.types.js';

export interface InitiateTransferRequest {
  source: 'balance' | (string & {});
  amount: number;
  recipient: string;
  reference?: string;
  reason?: string;
  currency?: PaystackCurrency;
  account_reference?: string;
}

export interface Transfer {
  id: number;
  domain?: string;
  amount?: number;
  currency?: string;
  reference?: string;
  source?: string;
  source_details?: unknown;
  reason?: string | null;
  status?: string;
  failures?: unknown;
  transfer_code?: string;
  titan_code?: string | null;
  transferred_at?: string | null;
  integration?: number;
  request?: number;
  recipient?: number | TransferRecipient;
  createdAt?: string;
  updatedAt?: string;
  fee_charged?: number;
  fees_breakdown?: unknown;
  gateway_response?: string | null;
  session?: Record<string, unknown>;
  [key: string]: unknown;
}

export interface FinalizeTransferRequest {
  transfer_code: string;
  otp: string;
}

export interface BulkTransferItem {
  amount: number;
  recipient: string;
  reference?: string;
  reason?: string;
}

export interface InitiateBulkTransferRequest {
  source: 'balance' | (string & {});
  currency?: PaystackCurrency;
  transfers: BulkTransferItem[];
}

export interface BulkTransferResult {
  reference?: string;
  recipient?: string;
  amount?: number;
  transfer_code?: string;
  currency?: string;
  status?: string;
  [key: string]: unknown;
}

export interface ListTransfersQuery extends PaginationQuery {
  recipient?: number;
}
