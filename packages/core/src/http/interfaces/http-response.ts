/**
 * Transport-agnostic HTTP response.
 */
export interface HttpResponse<T> {
  status: number;
  headers: Headers;
  data: T;
}
