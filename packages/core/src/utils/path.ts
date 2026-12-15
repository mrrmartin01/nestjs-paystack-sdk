/**
 * Encodes a single URL path segment (e.g. email or code).
 */
export function encodePathSegment(value: string | number): string {
  return encodeURIComponent(String(value));
}
