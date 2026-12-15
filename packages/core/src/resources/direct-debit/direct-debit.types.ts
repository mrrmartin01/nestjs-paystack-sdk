export interface TriggerActivationChargeRequest {
  customer_ids: Array<number | string>;
}

export interface ListMandateAuthorizationsQuery {
  cursor?: string;
  status?: 'pending' | 'active' | 'revoked' | (string & {});
  per_page?: number;
}

export interface DirectDebitMandateAuthorization {
  id?: number;
  status?: string;
  authorization_code?: string;
  customer?: Record<string, unknown>;
  [key: string]: unknown;
}
