/** ISO 4217 currency codes commonly used with Paystack. */
export type PaystackCurrency = 'NGN' | 'USD' | 'GHS' | 'ZAR' | 'KES' | 'XOF' | (string & {});

/** Amount in the subunit of the currency (kobo, pesewa, cents, etc.). */
export type PaystackAmount = number | string;

/** Arbitrary metadata object attached to Paystack resources. */
export type PaystackMetadata = Record<string, unknown>;

/** Offset/page pagination query parameters used by many list endpoints. */
export interface PaginationQuery {
  perPage?: number;
  page?: number;
  from?: string;
  to?: string;
}

/** Common meta object returned by offset-paginated list endpoints. */
export interface OffsetPaginationMeta {
  total?: number;
  skipped?: number;
  perPage?: number;
  page?: number;
  pageCount?: number;
  [key: string]: unknown;
}

/** Cursor-style pagination meta used by some list endpoints (e.g. customers). */
export interface CursorPaginationMeta {
  next?: string | null;
  previous?: string | null;
  perPage?: number;
  [key: string]: unknown;
}

export type PaymentChannel =
  | 'card'
  | 'bank'
  | 'apple_pay'
  | 'ussd'
  | 'qr'
  | 'mobile_money'
  | 'bank_transfer'
  | 'eft'
  | 'capitec_pay'
  | 'payattitude'
  | (string & {});

export type ChargeBearer = 'account' | 'subaccount';

/** Authorization object as returned by Paystack (wire-format field names). */
export interface PaystackAuthorization {
  authorization_code?: string | null;
  bin?: string | null;
  last4?: string | null;
  exp_month?: string | null;
  exp_year?: string | null;
  channel?: string | null;
  card_type?: string | null;
  bank?: string | null;
  country_code?: string | null;
  brand?: string | null;
  reusable?: boolean | null;
  signature?: string | null;
  account_name?: string | null;
  [key: string]: unknown;
}

/** Customer summary embedded in many responses. */
export interface PaystackCustomerSummary {
  id?: number;
  first_name?: string | null;
  last_name?: string | null;
  email?: string | null;
  customer_code?: string;
  phone?: string | null;
  metadata?: PaystackMetadata | null;
  risk_action?: string;
  international_format_phone?: string | null;
  [key: string]: unknown;
}
