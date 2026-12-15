import type { PaystackResponse } from '../../types/response.js';
import { encodePathSegment } from '../../utils/path.js';
import { BaseResource } from '../base-resource.js';
import type {
  CreateOrderRequest,
  ListOrdersQuery,
  ListProductOrdersQuery,
  Order,
} from './order.types.js';

/**
 * Orders API resource.
 * @see https://paystack.com/docs/api/order/
 */
export class OrderResource extends BaseResource {
  /** Create an order. */
  create(body: CreateOrderRequest): Promise<PaystackResponse<Order>> {
    return this.post<Order>('/order', body);
  }

  /** List orders. */
  list(query?: ListOrdersQuery): Promise<PaystackResponse<Order[]>> {
    return this.get<Order[]>('/order', query as Record<string, unknown> | undefined);
  }

  /** Fetch an order by ID. */
  fetch(id: string | number): Promise<PaystackResponse<Order>> {
    return this.get<Order>(`/order/${encodePathSegment(id)}`);
  }

  /** List orders for a product. */
  listProductOrders(
    productId: string | number,
    query?: ListProductOrdersQuery,
  ): Promise<PaystackResponse<Order[]>> {
    return this.get<Order[]>(
      `/order/product/${encodePathSegment(productId)}`,
      query as Record<string, unknown> | undefined,
    );
  }

  /** Validate an order by code. */
  validate(code: string): Promise<PaystackResponse<Order>> {
    return this.get<Order>(`/order/${encodePathSegment(code)}/validate`);
  }
}
