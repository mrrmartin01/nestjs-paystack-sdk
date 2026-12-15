import type { PaginationQuery, PaystackMetadata } from '../../types/common.js';

export interface CreateSubaccountRequest {
  business_name: string;
  bank_code: string;
  account_number: string;
  percentage_charge: number;
  description?: string;
  primary_contact_email?: string;
  primary_contact_name?: string;
  primary_contact_phone?: string;
  metadata?: PaystackMetadata | string;
}

export interface UpdateSubaccountRequest {
  business_name?: string;
  bank_code?: string;
  account_number?: string;
  active?: boolean;
  percentage_charge?: number;
  description?: string;
  primary_contact_email?: string;
  primary_contact_name?: string;
  primary_contact_phone?: string;
  settlement_bank?: string;
  metadata?: PaystackMetadata | string;
}

export type ListSubaccountsQuery = PaginationQuery;

export interface Subaccount {
  id?: number;
  integration?: number;
  domain?: string;
  subaccount_code?: string;
  business_name?: string;
  description?: string | null;
  primary_contact_name?: string | null;
  primary_contact_email?: string | null;
  primary_contact_phone?: string | null;
  metadata?: PaystackMetadata | null;
  percentage_charge?: number;
  is_verified?: boolean;
  settlement_bank?: string;
  account_number?: string;
  settlement_schedule?: string;
  active?: boolean;
  migrate?: boolean;
  currency?: string;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
}
