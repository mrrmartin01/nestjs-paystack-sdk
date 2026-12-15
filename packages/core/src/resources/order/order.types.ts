import type { PaginationQuery, PaystackCurrency } from '../../types/common.js';

export interface OrderLineItem {
  product_id: number | string;
  quantity: number;
  [key: string]: unknown;
}

export interface CreateOrderRequest {
  customer: string | number;
  line_items: OrderLineItem[];
  email?: string;
  currency?: PaystackCurrency;
  shipping?: Record<string, unknown>;
  metadata?: Record<string, unknown>;
  [key: string]: unknown;
}

export type ListOrdersQuery = PaginationQuery;

export type ListProductOrdersQuery = PaginationQuery;

export interface Order {
  id?: number;
  order_code?: string;
  status?: string;
  amount?: number;
  currency?: string;
  email?: string;
  customer?: number | Record<string, unknown>;
  integration?: number;
  domain?: string;
  line_items?: Array<Record<string, unknown>>;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
}
