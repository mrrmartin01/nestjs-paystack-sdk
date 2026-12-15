export interface ResolveAccountNumberQuery {
  account_number: string;
  bank_code: string;
}

export interface ResolvedAccount {
  account_number?: string;
  account_name?: string;
  bank_id?: number;
  [key: string]: unknown;
}

export interface ValidateAccountRequest {
  bank_code: string;
  country_code: string;
  account_number: string;
  account_name: string;
  account_type: 'personal' | 'business' | (string & {});
  document_type: 'identityNumber' | 'passportNumber' | 'businessRegistrationNumber' | (string & {});
  document_number?: string;
}

export interface ValidatedAccount {
  verified?: boolean;
  verificationMessage?: string;
  [key: string]: unknown;
}

export interface CardBin {
  bin?: string;
  brand?: string;
  sub_brand?: string;
  country_code?: string;
  country_name?: string;
  card_type?: string;
  bank?: string;
  linked_bank_id?: number;
  [key: string]: unknown;
}
