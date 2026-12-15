import type { PaginationQuery, PaystackCurrency } from '../../types/common.js';

export interface CreateStorefrontRequest {
  name: string;
  slug?: string;
  currency?: PaystackCurrency;
  description?: string;
  [key: string]: unknown;
}

export interface UpdateStorefrontRequest {
  name?: string;
  slug?: string;
  description?: string;
  [key: string]: unknown;
}

export interface ListStorefrontsQuery extends PaginationQuery {
  status?: string;
}

export type ListStorefrontOrdersQuery = PaginationQuery;
export type ListStorefrontProductsQuery = PaginationQuery;

export interface AddProductsToStorefrontRequest {
  products: Array<number | string>;
}

export interface DuplicateStorefrontRequest {
  name?: string;
  [key: string]: unknown;
}

export interface Storefront {
  id?: number;
  name?: string;
  slug?: string;
  currency?: string;
  description?: string | null;
  integration?: number;
  domain?: string;
  status?: string;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
}
