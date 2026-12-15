import type { ChargeBearer, PaginationQuery, PaystackCurrency } from '../../types/common.js';

export type SplitType = 'percentage' | 'flat';

export interface SplitSubaccountShare {
  subaccount: string;
  share: number;
}

export interface CreateSplitRequest {
  name: string;
  type: SplitType;
  currency: PaystackCurrency;
  subaccounts: SplitSubaccountShare[];
  bearer_type?: 'subaccount' | 'account' | 'all-proportional' | 'all';
  bearer_subaccount?: string;
}

export interface UpdateSplitRequest {
  name?: string;
  active?: boolean;
  bearer_type?: 'subaccount' | 'account' | 'all-proportional' | 'all';
  bearer_subaccount?: string;
}

export interface AddSplitSubaccountRequest {
  subaccount: string;
  share: number;
}

export interface RemoveSplitSubaccountRequest {
  subaccount: string;
}

export interface ListSplitsQuery extends PaginationQuery {
  name?: string;
  active?: boolean;
  sort_by?: string;
}

export interface Split {
  id?: number;
  name?: string;
  type?: SplitType | string;
  currency?: string;
  integration?: number;
  domain?: string;
  split_code?: string;
  active?: boolean;
  bearer_type?: string | ChargeBearer;
  bearer_subaccount?: number | string | null;
  createdAt?: string;
  updatedAt?: string;
  subaccounts?: Array<Record<string, unknown>>;
  total_subaccounts?: number;
  [key: string]: unknown;
}
