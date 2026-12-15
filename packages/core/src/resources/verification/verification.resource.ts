import type { PaystackResponse } from '../../types/response.js';
import { encodePathSegment } from '../../utils/path.js';
import { BaseResource } from '../base-resource.js';
import type {
  CardBin,
  ResolveAccountNumberQuery,
  ResolvedAccount,
  ValidateAccountRequest,
  ValidatedAccount,
} from './verification.types.js';

/**
 * Verification API resource.
 * @see https://paystack.com/docs/api/verification/
 */
export class VerificationResource extends BaseResource {
  /** Resolve an account number to an account name. */
  resolveAccountNumber(
    query: ResolveAccountNumberQuery,
  ): Promise<PaystackResponse<ResolvedAccount>> {
    return this.get<ResolvedAccount>('/bank/resolve', query as unknown as Record<string, unknown>);
  }

  /** Validate a bank account. */
  validateAccount(body: ValidateAccountRequest): Promise<PaystackResponse<ValidatedAccount>> {
    return this.post<ValidatedAccount>('/bank/validate', body);
  }

  /** Resolve a card BIN. */
  resolveCardBin(bin: string): Promise<PaystackResponse<CardBin>> {
    return this.get<CardBin>(`/decision/bin/${encodePathSegment(bin)}`);
  }
}
