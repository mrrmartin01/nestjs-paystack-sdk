import type { PaginationQuery } from '../../types/common.js';

export interface ListSettlementsQuery extends PaginationQuery {
  status?: 'success' | 'processing' | 'pending' | 'failed' | (string & {});
  subaccount?: string;
}

export type ListSettlementTransactionsQuery = PaginationQuery;

export interface Settlement {
  id?: number;
  domain?: string;
  status?: string;
  currency?: string;
  integration?: number;
  total_amount?: number;
  effective_amount?: number;
  total_fees?: number;
  total_processed?: number;
  deductions?: unknown;
  settlement_date?: string;
  settled_by?: string | null;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
}

export interface SettlementTransaction {
  id?: number;
  domain?: string;
  status?: string;
  reference?: string;
  amount?: number;
  currency?: string;
  paid_at?: string;
  [key: string]: unknown;
}
