import type {
  ChargeBearer,
  PaginationQuery,
  PaymentChannel,
  PaystackAmount,
  PaystackAuthorization,
  PaystackCurrency,
  PaystackCustomerSummary,
  PaystackMetadata,
} from '../../types/common.js';

export interface InitializeTransactionRequest {
  amount: PaystackAmount;
  email: string;
  channels?: PaymentChannel[];
  currency?: PaystackCurrency;
  reference?: string;
  callback_url?: string;
  plan?: string;
  invoice_limit?: number;
  metadata?: PaystackMetadata | string;
  split_code?: string;
  subaccount?: string;
  transaction_charge?: number;
  bearer?: ChargeBearer;
}

export interface InitializeTransactionData {
  authorization_url: string;
  access_code: string;
  reference: string;
  [key: string]: unknown;
}

export interface ListTransactionsQuery extends PaginationQuery {
  customer?: number;
  terminalid?: string;
  status?: 'failed' | 'success' | 'abandoned' | (string & {});
  amount?: PaystackAmount;
  currency?: PaystackCurrency;
  settlement?: number;
}

export interface Transaction {
  id: number;
  domain?: string;
  status?: string;
  reference?: string;
  amount?: number;
  message?: string | null;
  gateway_response?: string | null;
  paid_at?: string | null;
  created_at?: string;
  channel?: string;
  currency?: string;
  ip_address?: string | null;
  metadata?: PaystackMetadata | string | null;
  fees?: number | null;
  authorization?: PaystackAuthorization | null;
  customer?: PaystackCustomerSummary | null;
  plan?: unknown;
  [key: string]: unknown;
}

export interface ChargeAuthorizationRequest {
  amount: PaystackAmount;
  email: string;
  authorization_code: string;
  reference?: string;
  currency?: PaystackCurrency;
  metadata?: PaystackMetadata | string;
  channels?: PaymentChannel[];
  subaccount?: string;
  transaction_charge?: number;
  bearer?: ChargeBearer;
  queue?: boolean;
}

export interface TransactionTimelineData {
  time_spent?: number;
  attempts?: number;
  authentication?: string | null;
  errors?: number;
  success?: boolean;
  mobile?: boolean;
  input?: unknown[];
  channel?: string | null;
  history?: Array<Record<string, unknown>>;
  [key: string]: unknown;
}

export type TransactionTotalsQuery = PaginationQuery;

export interface TransactionTotalsData {
  total_transactions?: number;
  total_volume?: number;
  total_volume_by_currency?: Array<{ currency: string; amount: number }>;
  pending_transfers?: number;
  pending_transfers_by_currency?: Array<{ currency: string; amount: number }>;
  [key: string]: unknown;
}

export interface ExportTransactionsQuery extends PaginationQuery {
  customer?: number;
  status?: string;
  currency?: PaystackCurrency;
  amount?: PaystackAmount;
  settled?: boolean;
  settlement?: number;
  payment_page?: number;
}

export interface ExportTransactionsData {
  path?: string;
  [key: string]: unknown;
}

export interface PartialDebitRequest {
  authorization_code: string;
  currency: PaystackCurrency;
  amount: PaystackAmount;
  email: string;
  reference?: string;
  at_least?: PaystackAmount;
}
