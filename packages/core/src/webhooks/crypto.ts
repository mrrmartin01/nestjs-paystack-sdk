import { createHmac, timingSafeEqual } from 'node:crypto';

/**
 * HMAC-SHA512 digest as a Buffer (binary).
 */
export function hmacSha512(secret: string, parts: Array<string | Uint8Array>): Buffer {
  const hmac = createHmac('sha512', secret);
  for (const part of parts) {
    hmac.update(part);
  }
  return hmac.digest();
}

/**
 * Constant-time comparison of two equal-length digests.
 * Returns false when lengths differ (after a dummy compare to reduce timing skew).
 */
export function safeEqual(a: Buffer, b: Buffer): boolean {
  if (a.length !== b.length) {
    timingSafeEqual(a, a);
    return false;
  }
  return timingSafeEqual(a, b);
}

/**
 * Constant-time compare of hex digest strings (lowercase).
 */
export function safeEqualHex(expected: Buffer, hex: string): boolean {
  if (!/^[0-9a-f]+$/i.test(hex) || hex.length !== expected.length * 2) {
    return false;
  }
  try {
    return safeEqual(expected, Buffer.from(hex, 'hex'));
  } catch {
    return false;
  }
}
