export interface ParsedPaystackSignature {
  timestamp: number;
  signatures: Array<{ keyId: string; hex: string }>;
}

/**
 * Parses `Paystack-Signature: t=...,v1=whk_...:hex,...`
 * Returns null when the header is malformed.
 */
export function parsePaystackSignatureHeader(header: string): ParsedPaystackSignature | null {
  if (typeof header !== 'string' || header.trim().length === 0) {
    return null;
  }

  let timestamp: number | null = null;
  const signatures: Array<{ keyId: string; hex: string }> = [];

  for (const part of header.split(',')) {
    const separator = part.indexOf('=');
    if (separator === -1) {
      continue;
    }

    const key = part.slice(0, separator).trim();
    const value = part.slice(separator + 1).trim();

    if (key === 't') {
      if (timestamp !== null || !/^[0-9]+$/.test(value)) {
        return null;
      }
      timestamp = Number(value);
      continue;
    }

    if (key === 'v1') {
      const colon = value.indexOf(':');
      if (colon === -1) {
        continue;
      }
      const keyId = value.slice(0, colon);
      const hex = value.slice(colon + 1);
      if (!keyId.startsWith('whk_') || !/^[0-9a-f]{128}$/i.test(hex)) {
        continue;
      }
      signatures.push({ keyId, hex: hex.toLowerCase() });
    }
    // Ignore unknown fields for forward compatibility.
  }

  if (timestamp === null || signatures.length === 0) {
    return null;
  }

  return { timestamp, signatures };
}
