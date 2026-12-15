import type { PaginationQuery, PaystackCurrency, PaystackMetadata } from '../../types/common.js';

export interface CreatePageRequest {
  name: string;
  description?: string;
  amount?: number;
  currency?: PaystackCurrency;
  slug?: string;
  type?: 'payment' | 'subscription' | 'product' | 'plan';
  plan?: string | number;
  fixed_amount?: boolean;
  split_code?: string;
  metadata?: PaystackMetadata;
  redirect_url?: string;
  success_message?: string;
  notification_email?: string;
  collect_phone?: boolean;
  custom_fields?: Array<Record<string, unknown>>;
}

export interface UpdatePageRequest {
  name?: string;
  description?: string;
  amount?: number;
  active?: boolean;
}

export type ListPagesQuery = PaginationQuery;

export interface AddProductsToPageRequest {
  product: Array<number | string>;
}

export interface PaymentPage {
  id?: number;
  name?: string;
  description?: string | null;
  amount?: number | null;
  currency?: string;
  slug?: string;
  integration?: number;
  domain?: string;
  type?: string;
  redirect_url?: string | null;
  active?: boolean;
  published?: boolean;
  migrate?: boolean;
  notification_email?: string | null;
  metadata?: PaystackMetadata | null;
  split_code?: string | null;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
}
