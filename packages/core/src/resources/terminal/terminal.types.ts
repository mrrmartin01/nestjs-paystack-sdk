import type { PaginationQuery } from '../../types/common.js';

export type TerminalEventType = 'invoice' | 'transaction' | (string & {});
export type TerminalEventAction = 'process' | 'view' | 'print' | (string & {});

export interface SendTerminalEventRequest {
  type: TerminalEventType;
  action: TerminalEventAction;
  data: Record<string, unknown>;
}

export interface ListTerminalsQuery extends PaginationQuery {
  next?: string;
  previous?: string;
  search?: string;
  status?: string;
}

export interface UpdateTerminalRequest {
  name?: string;
  address?: string;
}

export interface CommissionTerminalRequest {
  serial_number: string;
}

export type DecommissionTerminalRequest = CommissionTerminalRequest;

export interface Terminal {
  id?: number;
  serial_number?: string;
  device_make?: string | null;
  terminal_id?: string;
  integration?: number;
  domain?: string;
  name?: string;
  address?: string | null;
  status?: string;
  [key: string]: unknown;
}

export interface TerminalEventResult {
  id?: string;
  [key: string]: unknown;
}

export interface TerminalPresence {
  online?: boolean;
  available?: boolean;
  [key: string]: unknown;
}
