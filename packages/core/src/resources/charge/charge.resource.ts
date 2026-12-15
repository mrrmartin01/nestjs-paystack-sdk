import type { RequestExecutor } from '../../http/request-executor.js';
import type { PaystackResponse } from '../../types/response.js';
import { encodePathSegment } from '../../utils/path.js';
import { CHARGE_PATHS } from './charge.constants.js';
import type {
  ChargeData,
  CreateChargeRequest,
  SubmitAddressRequest,
  SubmitBirthdayRequest,
  SubmitOtpRequest,
  SubmitPhoneRequest,
  SubmitPinRequest,
} from './charge.types.js';

/**
 * Charges API resource.
 * @see https://paystack.com/docs/api/charge/
 */
export class ChargeResource {
  constructor(private readonly executor: RequestExecutor) {}

  /** Initiate a payment with a chosen channel. */
  create(body: CreateChargeRequest): Promise<PaystackResponse<ChargeData>> {
    return this.executor.execute({
      method: 'POST',
      path: CHARGE_PATHS.create,
      body,
    });
  }

  /** Submit PIN to continue a charge. */
  submitPin(body: SubmitPinRequest): Promise<PaystackResponse<ChargeData>> {
    return this.executor.execute({
      method: 'POST',
      path: CHARGE_PATHS.submitPin,
      body,
    });
  }

  /** Submit OTP to complete a charge. */
  submitOtp(body: SubmitOtpRequest): Promise<PaystackResponse<ChargeData>> {
    return this.executor.execute({
      method: 'POST',
      path: CHARGE_PATHS.submitOtp,
      body,
    });
  }

  /** Submit phone number when requested. */
  submitPhone(body: SubmitPhoneRequest): Promise<PaystackResponse<ChargeData>> {
    return this.executor.execute({
      method: 'POST',
      path: CHARGE_PATHS.submitPhone,
      body,
    });
  }

  /** Submit birthday when requested. */
  submitBirthday(body: SubmitBirthdayRequest): Promise<PaystackResponse<ChargeData>> {
    return this.executor.execute({
      method: 'POST',
      path: CHARGE_PATHS.submitBirthday,
      body,
    });
  }

  /** Submit address to continue a charge. */
  submitAddress(body: SubmitAddressRequest): Promise<PaystackResponse<ChargeData>> {
    return this.executor.execute({
      method: 'POST',
      path: CHARGE_PATHS.submitAddress,
      body,
    });
  }

  /** Check the status of a pending charge. */
  check(reference: string): Promise<PaystackResponse<ChargeData>> {
    return this.executor.execute({
      method: 'GET',
      path: CHARGE_PATHS.check(encodePathSegment(reference)),
    });
  }
}
