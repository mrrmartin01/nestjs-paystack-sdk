export interface ListBanksQuery {
  country?: string;
  use_cursor?: boolean;
  perPage?: number;
  pay_with_bank_transfer?: boolean;
  pay_with_bank?: boolean;
  enabled_for_verification?: boolean;
  next?: string;
  previous?: string;
  gateway?: string;
  type?: string;
  currency?: string;
  include_nip_sort_code?: boolean;
}

export interface ListStatesQuery {
  country: string;
}

export interface Bank {
  id?: number;
  name?: string;
  slug?: string;
  code?: string;
  longcode?: string;
  gateway?: string | null;
  pay_with_bank?: boolean;
  active?: boolean;
  country?: string;
  currency?: string;
  type?: string;
  is_deleted?: boolean;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
}

export interface Country {
  id?: number;
  name?: string;
  iso_code?: string;
  default_currency_code?: string;
  integration_defaults?: Record<string, unknown>;
  calling_code?: string;
  pilot_mode?: boolean;
  [key: string]: unknown;
}

export interface AddressVerificationState {
  name?: string;
  slug?: string;
  abbreviation?: string;
  [key: string]: unknown;
}
