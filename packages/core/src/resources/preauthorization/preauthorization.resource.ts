import type { PaystackResponse } from '../../types/response.js';
import { encodePathSegment } from '../../utils/path.js';
import { BaseResource } from '../base-resource.js';
import type {
  CapturePreauthorizationRequest,
  InitializePreauthorizationRequest,
  ListPreauthorizationsQuery,
  Preauthorization,
  ReleasePreauthorizationRequest,
  ReservePreauthorizationRequest,
} from './preauthorization.types.js';

/**
 * Preauthorization API resource.
 * @see https://paystack.com/docs/api/preauthorization/
 */
export class PreauthorizationResource extends BaseResource {
  /** Initialize a preauthorization. */
  initialize(body: InitializePreauthorizationRequest): Promise<PaystackResponse<Preauthorization>> {
    return this.post<Preauthorization>('/preauthorization/initialize', body);
  }

  /** Capture funds held by a preauthorization. */
  capture(body: CapturePreauthorizationRequest): Promise<PaystackResponse<Preauthorization>> {
    return this.post<Preauthorization>('/preauthorization/capture', body);
  }

  /** Reserve funds against a previously authorized card. */
  reserve(body: ReservePreauthorizationRequest): Promise<PaystackResponse<Preauthorization>> {
    return this.post<Preauthorization>('/preauthorization/reserve_authorization', body);
  }

  /** Verify a preauthorization by reference. */
  verify(reference: string): Promise<PaystackResponse<Preauthorization>> {
    return this.get<Preauthorization>(`/preauthorization/verify/${encodePathSegment(reference)}`);
  }

  /** Release held funds from a preauthorization. */
  release(body: ReleasePreauthorizationRequest): Promise<PaystackResponse<Preauthorization>> {
    return this.post<Preauthorization>('/preauthorization/release', body);
  }

  /** List preauthorizations. */
  list(query?: ListPreauthorizationsQuery): Promise<PaystackResponse<Preauthorization[]>> {
    return this.get<Preauthorization[]>(
      '/preauthorization',
      query as Record<string, unknown> | undefined,
    );
  }
}
