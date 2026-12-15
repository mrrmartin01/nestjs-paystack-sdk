import type { PaginationQuery, PaystackCurrency, PaystackMetadata } from '../../types/common.js';

export type TransferRecipientType = 'nuban' | 'ghipss' | 'mobile_money' | 'basa' | (string & {});

export interface CreateTransferRecipientRequest {
  type: TransferRecipientType;
  name: string;
  account_number?: string;
  bank_code?: string;
  description?: string;
  currency?: PaystackCurrency;
  authorization_code?: string;
  metadata?: PaystackMetadata;
}

export interface TransferRecipientDetails {
  authorization_code?: string | null;
  account_number?: string | null;
  account_name?: string | null;
  bank_code?: string | null;
  bank_name?: string | null;
  [key: string]: unknown;
}

export interface TransferRecipient {
  id: number;
  domain?: string;
  type?: string;
  currency?: string;
  name?: string;
  details?: TransferRecipientDetails;
  metadata?: PaystackMetadata | null;
  recipient_code: string;
  active?: boolean;
  is_deleted?: boolean;
  isDeleted?: boolean;
  description?: string | null;
  email?: string | null;
  integration?: number;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
}

export interface BulkCreateTransferRecipientRequest {
  batch: CreateTransferRecipientRequest[];
}

export interface BulkCreateTransferRecipientData {
  success: TransferRecipient[];
  errors: unknown[];
  [key: string]: unknown;
}

export type ListTransferRecipientsQuery = PaginationQuery;

export interface UpdateTransferRecipientRequest {
  name?: string;
  email?: string;
}
