import type { PaginationQuery } from '../../types/common.js';

export interface BulkChargeItem {
  authorization: string;
  amount: number;
  reference: string;
  [key: string]: unknown;
}

/** Initiate body is the array of charges itself. */
export type InitiateBulkChargeRequest = BulkChargeItem[];

export type ListBulkChargeBatchesQuery = PaginationQuery;

export interface ListBulkChargeBatchChargesQuery extends PaginationQuery {
  status?: 'pending' | 'success' | 'failed' | (string & {});
}

export interface BulkChargeBatch {
  id?: number;
  batch_code?: string;
  reference?: string;
  integration?: number;
  domain?: string;
  status?: string;
  total_charges?: number;
  pending_charges?: number;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
}

export interface BulkChargeBatchCharge {
  id?: number;
  status?: string;
  amount?: number;
  currency?: string;
  reference?: string;
  [key: string]: unknown;
}
