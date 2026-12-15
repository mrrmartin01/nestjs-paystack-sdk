import type { PaystackResponse } from '../../types/response.js';
import { BaseResource } from '../base-resource.js';
import type {
  AddressVerificationState,
  Bank,
  Country,
  ListBanksQuery,
  ListStatesQuery,
} from './miscellaneous.types.js';

/**
 * Miscellaneous API resource (banks, countries, address verification states).
 * @see https://paystack.com/docs/api/miscellaneous/
 */
export class MiscellaneousResource extends BaseResource {
  /** List banks supported by Paystack. */
  listBanks(query?: ListBanksQuery): Promise<PaystackResponse<Bank[]>> {
    return this.get<Bank[]>('/bank', query as Record<string, unknown> | undefined);
  }

  /** List countries supported by Paystack. */
  listCountries(): Promise<PaystackResponse<Country[]>> {
    return this.get<Country[]>('/country');
  }

  /** List states for address verification in a country. */
  listStates(query: ListStatesQuery): Promise<PaystackResponse<AddressVerificationState[]>> {
    return this.get<AddressVerificationState[]>(
      '/address_verification/states',
      query as unknown as Record<string, unknown>,
    );
  }
}
