import type { PaginationQuery, PaystackCurrency } from '../../types/common.js';

export interface CreateProductRequest {
  name: string;
  description: string;
  price: number;
  currency: PaystackCurrency;
  unlimited?: boolean;
  quantity?: number;
}

export interface UpdateProductRequest {
  name?: string;
  description?: string;
  price?: number;
  currency?: PaystackCurrency;
  unlimited?: boolean;
  quantity?: number;
}

export type ListProductsQuery = PaginationQuery;

export interface Product {
  id?: number;
  name?: string;
  description?: string;
  product_code?: string;
  price?: number;
  currency?: string;
  quantity?: number | null;
  type?: string;
  unlimited?: boolean;
  integration?: number;
  domain?: string;
  metadata?: Record<string, unknown> | null;
  slug?: string;
  is_shippable?: boolean;
  active?: boolean;
  in_stock?: boolean;
  minimum_orderable?: number;
  maximum_orderable?: number | null;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
}
