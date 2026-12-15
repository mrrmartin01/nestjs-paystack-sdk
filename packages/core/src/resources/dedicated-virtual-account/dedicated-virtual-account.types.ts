import type { PaginationQuery } from '../../types/common.js';

export interface CreateDedicatedVirtualAccountRequest {
  customer: string | number;
  preferred_bank?: string;
  subaccount?: string;
  split_code?: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
}

export interface AssignDedicatedVirtualAccountRequest {
  email: string;
  first_name: string;
  last_name: string;
  phone: string;
  preferred_bank: string;
  country: string;
  account_number?: string;
  bvn?: string;
  bank_code?: string;
  subaccount?: string;
  split_code?: string;
}

export interface ListDedicatedVirtualAccountsQuery extends PaginationQuery {
  active?: boolean;
  currency?: string;
  provider_slug?: string;
  bank_id?: string;
  customer?: string;
}

export interface RequeryDedicatedVirtualAccountQuery {
  account_number: string;
  provider_slug: string;
  date?: string;
}

export interface SplitDedicatedVirtualAccountRequest {
  customer: string | number;
  subaccount?: string;
  split_code?: string;
  preferred_bank?: string;
}

export interface RemoveDedicatedVirtualAccountSplitRequest {
  account_number: string;
}

export interface DedicatedVirtualAccount {
  id?: number;
  account_name?: string;
  account_number?: string;
  assigned?: boolean;
  currency?: string;
  metadata?: unknown;
  active?: boolean;
  bank?: Record<string, unknown>;
  assignment?: Record<string, unknown>;
  split_config?: Record<string, unknown>;
  customer?: Record<string, unknown>;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
}

export interface DedicatedVirtualAccountProvider {
  provider_slug?: string;
  bank_id?: number;
  bank_name?: string;
  id?: number;
  [key: string]: unknown;
}
