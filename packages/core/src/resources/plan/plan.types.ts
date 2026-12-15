import type { PaginationQuery, PaystackCurrency } from '../../types/common.js';

export type PlanInterval =
  'hourly' | 'daily' | 'weekly' | 'monthly' | 'quarterly' | 'biannually' | 'annually';

export interface CreatePlanRequest {
  name: string;
  amount: number;
  interval: PlanInterval;
  description?: string;
  send_invoices?: boolean;
  send_sms?: boolean;
  currency?: PaystackCurrency;
  invoice_limit?: number;
}

export interface UpdatePlanRequest {
  name?: string;
  amount?: number;
  interval?: PlanInterval;
  description?: string;
  send_invoices?: boolean;
  send_sms?: boolean;
  currency?: PaystackCurrency;
  invoice_limit?: number;
  update_existing_subscriptions?: boolean;
}

export interface ListPlansQuery extends PaginationQuery {
  interval?: PlanInterval;
  amount?: number;
}

export interface Plan {
  id?: number;
  name?: string;
  plan_code?: string;
  description?: string | null;
  amount?: number;
  interval?: string;
  send_invoices?: boolean;
  send_sms?: boolean;
  currency?: string;
  invoice_limit?: number;
  integration?: number;
  domain?: string;
  hosted_page?: boolean;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
}
