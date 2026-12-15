import type { PaginationQuery, PaystackCurrency } from '../../types/common.js';

export interface PaymentRequestLineItem {
  name: string;
  amount: number;
  quantity?: number;
  [key: string]: unknown;
}

export interface PaymentRequestTax {
  name: string;
  amount: number;
  [key: string]: unknown;
}

export interface CreatePaymentRequestRequest {
  customer: string | number;
  amount?: number;
  due_date?: string;
  description?: string;
  line_items?: PaymentRequestLineItem[];
  tax?: PaymentRequestTax[];
  currency?: PaystackCurrency;
  send_notification?: boolean;
  draft?: boolean;
  has_invoice?: boolean;
  invoice_number?: number;
  split_code?: string;
}

export interface UpdatePaymentRequestRequest {
  customer?: string | number;
  amount?: number;
  due_date?: string;
  description?: string;
  line_items?: PaymentRequestLineItem[];
  tax?: PaymentRequestTax[];
  currency?: PaystackCurrency;
  send_notification?: boolean;
  draft?: boolean;
  invoice_number?: number;
  split_code?: string;
}

export interface ListPaymentRequestsQuery extends PaginationQuery {
  customer?: string | number;
  status?: string;
  currency?: PaystackCurrency;
  include_archive?: boolean | string;
}

export interface FinalizePaymentRequestRequest {
  send_notification?: boolean;
}

export interface PaymentRequest {
  id?: number;
  domain?: string;
  amount?: number;
  currency?: string;
  due_date?: string | null;
  has_invoice?: boolean;
  invoice_number?: number | null;
  description?: string | null;
  pdf_url?: string | null;
  line_items?: PaymentRequestLineItem[];
  tax?: PaymentRequestTax[];
  request_code?: string;
  status?: string;
  paid?: boolean;
  paid_at?: string | null;
  metadata?: unknown;
  notifications?: unknown[];
  offline_reference?: string;
  customer?: number | Record<string, unknown>;
  created_at?: string;
  [key: string]: unknown;
}

export interface PaymentRequestTotals {
  pending?: Array<Record<string, unknown>>;
  successful?: Array<Record<string, unknown>>;
  total?: Array<Record<string, unknown>>;
  [key: string]: unknown;
}
