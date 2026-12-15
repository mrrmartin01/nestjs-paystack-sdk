import type { PaystackResponse } from '../../types/response.js';
import { encodePathSegment } from '../../utils/path.js';
import { BaseResource } from '../base-resource.js';
import type {
  CreateSubscriptionRequest,
  ListSubscriptionsQuery,
  SendSubscriptionUpdateEmailRequest,
  Subscription,
  SubscriptionManageLink,
  ToggleSubscriptionRequest,
} from './subscription.types.js';

/**
 * Subscriptions API resource.
 * @see https://paystack.com/docs/api/subscription/
 */
export class SubscriptionResource extends BaseResource {
  /** Create a subscription on your integration. */
  create(body: CreateSubscriptionRequest): Promise<PaystackResponse<Subscription>> {
    return this.post<Subscription>('/subscription', body);
  }

  /** List subscriptions. */
  list(query?: ListSubscriptionsQuery): Promise<PaystackResponse<Subscription[]>> {
    return this.get<Subscription[]>('/subscription', query as Record<string, unknown> | undefined);
  }

  /** Fetch a subscription by ID or code. */
  fetch(idOrCode: string | number): Promise<PaystackResponse<Subscription>> {
    return this.get<Subscription>(`/subscription/${encodePathSegment(idOrCode)}`);
  }

  /** Enable a subscription. */
  enable(body: ToggleSubscriptionRequest): Promise<PaystackResponse<unknown>> {
    return this.post<unknown>('/subscription/enable', body);
  }

  /** Disable a subscription. */
  disable(body: ToggleSubscriptionRequest): Promise<PaystackResponse<unknown>> {
    return this.post<unknown>('/subscription/disable', body);
  }

  /** Generate a link for a customer to update the card on a subscription. */
  generateUpdateLink(code: string): Promise<PaystackResponse<SubscriptionManageLink>> {
    return this.get<SubscriptionManageLink>(
      `/subscription/${encodePathSegment(code)}/manage/link/`,
    );
  }

  /** Email a customer a link to update the card on a subscription. */
  sendUpdateEmail(
    code: string,
    body?: SendSubscriptionUpdateEmailRequest,
  ): Promise<PaystackResponse<unknown>> {
    return this.post<unknown>(`/subscription/${encodePathSegment(code)}/manage/email/`, body);
  }
}
