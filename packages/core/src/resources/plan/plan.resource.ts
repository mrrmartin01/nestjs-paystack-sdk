import type { PaystackResponse } from '../../types/response.js';
import { encodePathSegment } from '../../utils/path.js';
import { BaseResource } from '../base-resource.js';
import type { CreatePlanRequest, ListPlansQuery, Plan, UpdatePlanRequest } from './plan.types.js';

/**
 * Plans API resource.
 * @see https://paystack.com/docs/api/plan/
 */
export class PlanResource extends BaseResource {
  /** Create a plan. */
  create(body: CreatePlanRequest): Promise<PaystackResponse<Plan>> {
    return this.post<Plan>('/plan', body);
  }

  /** List plans. */
  list(query?: ListPlansQuery): Promise<PaystackResponse<Plan[]>> {
    return this.get<Plan[]>('/plan', query as Record<string, unknown> | undefined);
  }

  /** Fetch a plan by ID or code. */
  fetch(idOrCode: string | number): Promise<PaystackResponse<Plan>> {
    return this.get<Plan>(`/plan/${encodePathSegment(idOrCode)}`);
  }

  /** Update a plan. */
  update(idOrCode: string | number, body: UpdatePlanRequest): Promise<PaystackResponse<unknown>> {
    return this.put<unknown>(`/plan/${encodePathSegment(idOrCode)}`, body);
  }
}
