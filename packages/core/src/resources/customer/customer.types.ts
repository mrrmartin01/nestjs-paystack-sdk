import type {
  PaginationQuery,
  PaystackAuthorization,
  PaystackMetadata,
} from '../../types/common.js';

export interface CreateCustomerRequest {
  email: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
  metadata?: PaystackMetadata;
}

export interface Customer {
  id: number;
  email?: string;
  first_name?: string | null;
  last_name?: string | null;
  phone?: string | null;
  metadata?: PaystackMetadata | null;
  domain?: string;
  customer_code: string;
  risk_action?: string;
  integration?: number;
  identified?: boolean;
  identifications?: unknown;
  createdAt?: string;
  updatedAt?: string;
  created_at?: string;
  updated_at?: string;
  transactions?: unknown[];
  subscriptions?: unknown[];
  authorizations?: PaystackAuthorization[];
  dedicated_account?: unknown;
  total_transactions?: number;
  total_transaction_value?: unknown;
  [key: string]: unknown;
}

export type ListCustomersQuery = PaginationQuery;

export interface UpdateCustomerRequest {
  first_name?: string;
  last_name?: string;
  phone?: string;
  metadata?: PaystackMetadata;
}

export interface ValidateCustomerRequest {
  country: string;
  type: 'bank_account' | (string & {});
  account_number: string;
  bvn: string;
  bank_code: string;
  first_name: string;
  last_name: string;
  middle_name?: string;
}

export interface SetCustomerRiskActionRequest {
  customer: string;
  risk_action: 'default' | 'allow' | 'deny';
}

export interface InitializeCustomerAuthorizationRequest {
  email: string;
  channel: 'direct_debit' | (string & {});
  callback_url?: string;
  use_hosted_url?: boolean;
  account?: {
    number: string;
    bank_code: string;
  };
  address?: {
    street: string;
    city: string;
    state: string;
  };
}

export interface InitializeCustomerAuthorizationData {
  redirect_url?: string;
  access_code?: string;
  reference?: string;
  [key: string]: unknown;
}

export interface VerifyCustomerAuthorizationData {
  authorization_code?: string;
  channel?: string;
  bank?: string;
  active?: boolean;
  customer?: {
    code?: string;
    email?: string;
    [key: string]: unknown;
  };
  [key: string]: unknown;
}

export interface InitializeDirectDebitRequest {
  account: {
    number: string;
    bank_code: string;
  };
  address: {
    street: string;
    city: string;
    state: string;
  };
}

export interface DirectDebitActivationChargeRequest {
  authorization_id: number;
}

export interface MandateAuthorization {
  id?: number;
  status?: string;
  mandate_id?: number;
  authorization_id?: number;
  authorization_code?: string;
  account_number?: string;
  bank_code?: string;
  bank_name?: string | null;
  customer?: Record<string, unknown>;
  authorized_at?: string;
  [key: string]: unknown;
}

export interface DeactivateAuthorizationRequest {
  authorization_code: string;
}
