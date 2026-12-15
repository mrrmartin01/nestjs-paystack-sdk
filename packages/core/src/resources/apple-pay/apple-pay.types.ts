import type { PaginationQuery } from '../../types/common.js';

export interface RegisterApplePayDomainRequest {
  domainName: string;
}

export type UnregisterApplePayDomainRequest = RegisterApplePayDomainRequest;

export interface ListApplePayDomainsQuery extends PaginationQuery {
  use_cursor?: boolean;
  next?: string;
  previous?: string;
}

export interface ApplePayDomains {
  domainNames?: string[];
  [key: string]: unknown;
}
