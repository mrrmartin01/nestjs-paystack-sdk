import type { PaystackResponse } from '../../types/response.js';
import { encodePathSegment } from '../../utils/path.js';
import { BaseResource } from '../base-resource.js';
import type {
  AddProductsToPageRequest,
  CreatePageRequest,
  ListPagesQuery,
  PaymentPage,
  UpdatePageRequest,
} from './page.types.js';

/**
 * Payment Pages API resource.
 * @see https://paystack.com/docs/api/page/
 */
export class PageResource extends BaseResource {
  /** Create a payment page. */
  create(body: CreatePageRequest): Promise<PaystackResponse<PaymentPage>> {
    return this.post<PaymentPage>('/page', body);
  }

  /** List payment pages. */
  list(query?: ListPagesQuery): Promise<PaystackResponse<PaymentPage[]>> {
    return this.get<PaymentPage[]>('/page', query as Record<string, unknown> | undefined);
  }

  /** Fetch a payment page by ID or slug. */
  fetch(idOrSlug: string | number): Promise<PaystackResponse<PaymentPage>> {
    return this.get<PaymentPage>(`/page/${encodePathSegment(idOrSlug)}`);
  }

  /** Update a payment page. */
  update(
    idOrSlug: string | number,
    body: UpdatePageRequest,
  ): Promise<PaystackResponse<PaymentPage>> {
    return this.put<PaymentPage>(`/page/${encodePathSegment(idOrSlug)}`, body);
  }

  /** Check the availability of a slug for a payment page. */
  checkSlugAvailability(slug: string): Promise<PaystackResponse<unknown>> {
    return this.get<unknown>(`/page/check_slug_availability/${encodePathSegment(slug)}`);
  }

  /** Add products to a payment page. */
  addProducts(
    id: string | number,
    body: AddProductsToPageRequest,
  ): Promise<PaystackResponse<PaymentPage>> {
    return this.post<PaymentPage>(`/page/${encodePathSegment(id)}/product`, body);
  }
}
