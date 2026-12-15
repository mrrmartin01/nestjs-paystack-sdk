const SECRET_HEADER_NAMES = new Set([
  'authorization',
  'x-paystack-signature',
  'paystack-signature',
]);

/** Normalized object keys (lowercase, no `_`/`-`) treated as secret-bearing. */
const SECRET_OBJECT_KEYS = new Set([
  'secretkey',
  'legacysecretkey',
  'signingsecrets',
  'authorizationcode',
  'cvv',
  'pin',
  'pan',
]);

const REDACTED = '[REDACTED]';

/**
 * Returns true when a header name is treated as secret-bearing.
 */
export function isSecretHeaderName(name: string): boolean {
  return SECRET_HEADER_NAMES.has(name.toLowerCase());
}

function isSecretObjectKey(name: string): boolean {
  return SECRET_OBJECT_KEYS.has(name.toLowerCase().replace(/[_-]/g, ''));
}

/**
 * Redacts known secret headers from a header map.
 */
export function redactHeaders(
  headers: Record<string, string> | undefined,
): Record<string, string> | undefined {
  if (!headers) {
    return undefined;
  }

  const redacted: Record<string, string> = {};
  for (const [key, value] of Object.entries(headers)) {
    redacted[key] = isSecretHeaderName(key) ? REDACTED : value;
  }
  return redacted;
}

/**
 * Redacts a secret key value when it appears inside arbitrary text.
 */
export function redactSecretInText(text: string, secretKey: string | undefined): string {
  if (!secretKey || secretKey.length === 0) {
    return text;
  }
  return text.split(secretKey).join(REDACTED);
}

/**
 * Deep-clones a JSON-compatible value while redacting secret headers and key material.
 */
export function redactValue(value: unknown, secretKey?: string): unknown {
  if (value === null || value === undefined) {
    return value;
  }

  if (typeof value === 'string') {
    return redactSecretInText(value, secretKey);
  }

  if (typeof value !== 'object') {
    return value;
  }

  if (Array.isArray(value)) {
    return value.map((item) => redactValue(item, secretKey));
  }

  const result: Record<string, unknown> = {};
  for (const [key, nested] of Object.entries(value as Record<string, unknown>)) {
    if (isSecretHeaderName(key) || isSecretObjectKey(key)) {
      result[key] = REDACTED;
      continue;
    }
    result[key] = redactValue(nested, secretKey);
  }
  return result;
}

export { REDACTED };
