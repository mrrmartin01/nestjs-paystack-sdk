import type { PaginationQuery, PaystackCurrency } from '../../types/common.js';

export interface CreateRefundRequest {
  transaction: string | number;
  amount?: number;
  currency?: PaystackCurrency;
  customer_note?: string;
  merchant_note?: string;
  reference?: string;
}

export interface Refund {
  id: number;
  integration?: number;
  domain?: string;
  transaction?: number | Record<string, unknown>;
  dispute?: number | null;
  amount?: number;
  deducted_amount?: number | null;
  currency?: string;
  channel?: string | null;
  fully_deducted?: boolean | number | null;
  refunded_by?: string;
  refunded_at?: string | null;
  expected_at?: string;
  settlement?: unknown;
  customer_note?: string;
  merchant_note?: string;
  status?: string;
  reference?: string;
  createdAt?: string;
  updatedAt?: string;
  created_at?: string;
  updated_at?: string;
  [key: string]: unknown;
}

export interface RetryRefundRequest {
  refund_account_details: {
    currency: PaystackCurrency;
    account_number: string;
    bank_id: string;
  };
}

export interface ListRefundsQuery extends PaginationQuery {
  transaction?: string | number;
  currency?: PaystackCurrency;
  reference?: string;
}
