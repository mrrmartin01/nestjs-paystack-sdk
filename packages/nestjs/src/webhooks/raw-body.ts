/**
 * Minimal request shape used for webhook verification.
 * Framework-agnostic: works with Express and Fastify when raw bytes are preserved.
 */
export interface PaystackWebhookRequest {
  rawBody?: Buffer | Uint8Array | string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
  header?: (name: string) => string | undefined;
  paystackEvent?: unknown;
}

/**
 * Reads raw webhook bytes from a request.
 * Prefers `rawBody`; falls back to a Buffer/Uint8Array `body` only.
 * Never re-serializes parsed JSON objects.
 */
export function getRawBody(request: PaystackWebhookRequest): Buffer {
  if (request.rawBody !== undefined) {
    if (typeof request.rawBody === 'string') {
      return Buffer.from(request.rawBody, 'utf8');
    }
    return Buffer.isBuffer(request.rawBody) ? request.rawBody : Buffer.from(request.rawBody);
  }

  if (typeof request.body === 'string') {
    return Buffer.from(request.body, 'utf8');
  }

  if (Buffer.isBuffer(request.body)) {
    return request.body;
  }

  if (request.body instanceof Uint8Array) {
    return Buffer.from(request.body);
  }

  throw new Error(
    'Missing raw webhook body. Configure Express/Fastify to preserve raw request bytes before JSON parsing. See docs/webhooks.md.',
  );
}

/**
 * Reads a header in a case-insensitive, Express/Fastify-compatible way.
 */
export function getHeader(request: PaystackWebhookRequest, name: string): string | undefined {
  const lower = name.toLowerCase();

  if (typeof request.header === 'function') {
    const value = request.header(name) ?? request.header(lower);
    if (value) {
      return value;
    }
  }

  if (!request.headers) {
    return undefined;
  }

  for (const [key, value] of Object.entries(request.headers)) {
    if (key.toLowerCase() !== lower) {
      continue;
    }
    if (Array.isArray(value)) {
      return value[0];
    }
    return value;
  }

  return undefined;
}
