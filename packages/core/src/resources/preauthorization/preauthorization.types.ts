import type { PaginationQuery, PaystackCurrency, PaystackMetadata } from '../../types/common.js';

export interface InitializePreauthorizationRequest {
  amount: number;
  email: string;
  currency: PaystackCurrency;
  reference?: string;
  callback_url?: string;
  metadata?: PaystackMetadata;
  channels?: string[];
  [key: string]: unknown;
}

export interface CapturePreauthorizationRequest {
  reference: string;
  amount: number;
  currency?: PaystackCurrency;
}

export interface ReservePreauthorizationRequest {
  authorization_code: string;
  amount: number;
  email: string;
  currency?: PaystackCurrency;
  reference?: string;
  metadata?: PaystackMetadata;
  [key: string]: unknown;
}

export interface ReleasePreauthorizationRequest {
  reference: string;
}

export type ListPreauthorizationsQuery = PaginationQuery;

export interface Preauthorization {
  reference?: string;
  access_code?: string;
  authorization_url?: string;
  status?: string;
  amount?: number;
  currency?: string;
  [key: string]: unknown;
}
