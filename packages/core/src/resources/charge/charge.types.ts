import type {
  ChargeBearer,
  PaystackAmount,
  PaystackAuthorization,
  PaystackCustomerSummary,
  PaystackMetadata,
} from '../../types/common.js';

export interface CreateChargeRequest {
  email: string;
  amount: PaystackAmount;
  split_code?: string;
  subaccount?: string;
  transaction_charge?: number;
  bearer?: ChargeBearer;
  bank?: {
    code: string;
    account_number: string;
    phone?: string;
    token?: string;
  };
  bank_transfer?: {
    account_expires_at?: string;
  };
  ussd?: {
    type: string;
  };
  mobile_money?: {
    phone?: string;
    account?: string;
    provider: string;
  };
  qr?: {
    provider: string;
  };
  eft?: {
    provider: string;
  };
  capitec_pay?: {
    identifier_key: string;
    identifier_value: string;
  };
  direct_debit?: {
    account?: Record<string, unknown>;
    address?: Record<string, unknown>;
    phone?: string;
  };
  authorization_code?: string;
  pin?: string;
  metadata?: PaystackMetadata;
  reference?: string;
  device_id?: string;
  birthday?: string;
  currency?: string;
}

export interface ChargeData {
  amount?: number;
  currency?: string;
  transaction_date?: string;
  status?: string;
  reference?: string;
  domain?: string;
  metadata?: PaystackMetadata | string | null;
  gateway_response?: string | null;
  message?: string | null;
  channel?: string;
  ip_address?: string | null;
  log?: unknown;
  fees?: number | null;
  authorization?: PaystackAuthorization | null;
  customer?: PaystackCustomerSummary | null;
  plan?: unknown;
  [key: string]: unknown;
}

export interface SubmitPinRequest {
  pin: string;
  reference: string;
}

export interface SubmitOtpRequest {
  otp: string;
  reference: string;
}

export interface SubmitPhoneRequest {
  phone: string;
  reference: string;
}

export interface SubmitBirthdayRequest {
  birthday: string;
  reference: string;
}

export interface SubmitAddressRequest {
  address: string;
  reference: string;
  city: string;
  state: string;
  zip_code: string;
}
