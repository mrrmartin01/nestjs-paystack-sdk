/**
 * Serializes a query object into an application/x-www-form-urlencoded query string
 * without a leading `?`. Omits `undefined` and `null` values. Arrays repeat the key.
 */
export function serializeQuery(query: Record<string, unknown> | undefined): string {
  if (!query) {
    return '';
  }

  const params = new URLSearchParams();

  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === null) {
      continue;
    }

    if (Array.isArray(value)) {
      for (const item of value) {
        if (item === undefined || item === null) {
          continue;
        }
        params.append(key, stringifyQueryValue(item));
      }
      continue;
    }

    params.append(key, stringifyQueryValue(value));
  }

  return params.toString();
}

/**
 * Appends serialized query parameters to a URL.
 */
export function appendQuery(url: string, query: Record<string, unknown> | undefined): string {
  const serialized = serializeQuery(query);
  if (!serialized) {
    return url;
  }

  const separator = url.includes('?') ? '&' : '?';
  return `${url}${separator}${serialized}`;
}

function stringifyQueryValue(value: unknown): string {
  if (typeof value === 'string') {
    return value;
  }
  if (typeof value === 'number' || typeof value === 'boolean' || typeof value === 'bigint') {
    return String(value);
  }
  return JSON.stringify(value);
}
