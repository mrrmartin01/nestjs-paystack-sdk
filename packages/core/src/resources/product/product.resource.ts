import type { PaystackResponse } from '../../types/response.js';
import { encodePathSegment } from '../../utils/path.js';
import { BaseResource } from '../base-resource.js';
import type {
  CreateProductRequest,
  ListProductsQuery,
  Product,
  UpdateProductRequest,
} from './product.types.js';

/**
 * Products API resource.
 * @see https://paystack.com/docs/api/product/
 */
export class ProductResource extends BaseResource {
  /** Create a product. */
  create(body: CreateProductRequest): Promise<PaystackResponse<Product>> {
    return this.post<Product>('/product', body);
  }

  /** List products. */
  list(query?: ListProductsQuery): Promise<PaystackResponse<Product[]>> {
    return this.get<Product[]>('/product', query as Record<string, unknown> | undefined);
  }

  /** Fetch a product by ID. */
  fetch(id: string | number): Promise<PaystackResponse<Product>> {
    return this.get<Product>(`/product/${encodePathSegment(id)}`);
  }

  /** Update a product. */
  update(id: string | number, body: UpdateProductRequest): Promise<PaystackResponse<Product>> {
    return this.put<Product>(`/product/${encodePathSegment(id)}`, body);
  }
}
