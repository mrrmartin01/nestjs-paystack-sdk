import type { PaginationQuery } from '../../types/common.js';

export interface Balance {
  currency?: string;
  balance?: number;
  [key: string]: unknown;
}

export interface ListBalanceLedgerQuery extends PaginationQuery {
  [key: string]: unknown;
}

export interface BalanceLedgerItem {
  id?: number;
  integration?: number;
  domain?: string;
  balance?: number;
  currency?: string;
  difference?: number;
  reason?: string;
  model_responsible?: string;
  model_row?: number;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
}

export interface ResendTransferOtpRequest {
  transfer_code: string;
  reason: 'resend_otp' | 'transfer' | (string & {});
}

export interface FinalizeDisableTransferOtpRequest {
  otp: string;
}
