import type { PaystackResponse } from '../../types/response.js';
import { encodePathSegment } from '../../utils/path.js';
import { BaseResource } from '../base-resource.js';
import type {
  AddProductsToStorefrontRequest,
  CreateStorefrontRequest,
  DuplicateStorefrontRequest,
  ListStorefrontOrdersQuery,
  ListStorefrontProductsQuery,
  ListStorefrontsQuery,
  Storefront,
  UpdateStorefrontRequest,
} from './storefront.types.js';

/**
 * Storefronts API resource.
 * @see https://paystack.com/docs/api/storefront/
 */
export class StorefrontResource extends BaseResource {
  /** Create a storefront. */
  create(body: CreateStorefrontRequest): Promise<PaystackResponse<Storefront>> {
    return this.post<Storefront>('/storefront', body);
  }

  /** List storefronts. */
  list(query?: ListStorefrontsQuery): Promise<PaystackResponse<Storefront[]>> {
    return this.get<Storefront[]>('/storefront', query as Record<string, unknown> | undefined);
  }

  /** Fetch a storefront by ID. */
  fetch(id: string | number): Promise<PaystackResponse<Storefront>> {
    return this.get<Storefront>(`/storefront/${encodePathSegment(id)}`);
  }

  /** Update a storefront. */
  update(
    id: string | number,
    body: UpdateStorefrontRequest,
  ): Promise<PaystackResponse<Storefront>> {
    return this.put<Storefront>(`/storefront/${encodePathSegment(id)}`, body);
  }

  /** Delete a storefront. */
  remove(id: string | number): Promise<PaystackResponse<unknown>> {
    return this.delete<unknown>(`/storefront/${encodePathSegment(id)}`);
  }

  /** Verify that a storefront slug is available. */
  verifySlug(slug: string): Promise<PaystackResponse<unknown>> {
    return this.get<unknown>(`/storefront/verify/${encodePathSegment(slug)}`);
  }

  /** List orders for a storefront. */
  listOrders(
    id: string | number,
    query?: ListStorefrontOrdersQuery,
  ): Promise<PaystackResponse<unknown[]>> {
    return this.get<unknown[]>(
      `/storefront/${encodePathSegment(id)}/orders`,
      query as Record<string, unknown> | undefined,
    );
  }

  /** Add products to a storefront. */
  addProducts(
    id: string | number,
    body: AddProductsToStorefrontRequest,
  ): Promise<PaystackResponse<unknown>> {
    return this.post<unknown>(`/storefront/${encodePathSegment(id)}/product`, body);
  }

  /** List products in a storefront. */
  listProducts(
    id: string | number,
    query?: ListStorefrontProductsQuery,
  ): Promise<PaystackResponse<unknown[]>> {
    return this.get<unknown[]>(
      `/storefront/${encodePathSegment(id)}/products`,
      query as Record<string, unknown> | undefined,
    );
  }

  /** Publish a storefront. */
  publish(id: string | number): Promise<PaystackResponse<unknown>> {
    return this.post<unknown>(`/storefront/${encodePathSegment(id)}/publish`);
  }

  /** Duplicate a storefront by slug. */
  duplicate(
    slug: string,
    body?: DuplicateStorefrontRequest,
  ): Promise<PaystackResponse<Storefront>> {
    return this.post<Storefront>(`/storefront/${encodePathSegment(slug)}/duplicate`, body);
  }
}
