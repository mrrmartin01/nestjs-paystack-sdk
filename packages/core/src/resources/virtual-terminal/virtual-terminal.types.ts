import type { PaginationQuery, PaystackCurrency } from '../../types/common.js';

export interface VirtualTerminalDestination {
  target: string;
  name: string;
}

export interface CreateVirtualTerminalRequest {
  name: string;
  destinations: VirtualTerminalDestination[];
  currency?: PaystackCurrency;
  metadata?: Record<string, unknown>;
  customFields?: Array<Record<string, unknown>>;
}

export interface UpdateVirtualTerminalRequest {
  name: string;
}

export interface ListVirtualTerminalsQuery extends PaginationQuery {
  status?: 'active' | 'inactive' | (string & {});
  search?: string;
}

export interface VirtualTerminalDestinationsRequest {
  destinations: VirtualTerminalDestination[];
}

export interface VirtualTerminalSplitCodeRequest {
  split_code: string;
}

export interface VirtualTerminal {
  id?: number;
  code?: string;
  name?: string;
  integration?: number;
  domain?: string;
  currency?: string;
  active?: boolean;
  destinations?: Array<Record<string, unknown>>;
  metadata?: Record<string, unknown> | null;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
}
