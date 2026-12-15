import type { PaginationQuery } from '../../types/common.js';

export interface CreateSubscriptionRequest {
  customer: string;
  plan: string;
  authorization?: string;
  start_date?: string;
}

export interface ListSubscriptionsQuery extends PaginationQuery {
  customer?: number | string;
  plan?: number | string;
}

export interface ToggleSubscriptionRequest {
  code: string;
  token: string;
}

export interface Subscription {
  id?: number;
  domain?: string;
  status?: string;
  subscription_code?: string;
  email_token?: string;
  amount?: number;
  cron_expression?: string;
  next_payment_date?: string | null;
  open_invoice?: string | null;
  integration?: number;
  plan?: Record<string, unknown> | number;
  authorization?: Record<string, unknown> | number;
  customer?: Record<string, unknown> | number;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
}

export interface SubscriptionManageLink {
  link?: string;
  [key: string]: unknown;
}

export interface SendSubscriptionUpdateEmailRequest {
  email: string;
  [key: string]: unknown;
}
