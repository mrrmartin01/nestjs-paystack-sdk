import { describe, expect, it } from 'vitest';
import { appendQuery, serializeQuery } from '../src/index.js';

describe('serializeQuery', () => {
  it('omits nullish values', () => {
    expect(serializeQuery({ a: 1, b: undefined, c: null, d: 'x' })).toBe('a=1&d=x');
  });

  it('repeats array keys', () => {
    expect(serializeQuery({ status: ['success', 'failed'] })).toBe('status=success&status=failed');
  });

  it('returns empty string for undefined query', () => {
    expect(serializeQuery(undefined)).toBe('');
  });
});

describe('appendQuery', () => {
  it('appends with ? or &', () => {
    expect(appendQuery('https://api.paystack.co/customer', { page: 2 })).toBe(
      'https://api.paystack.co/customer?page=2',
    );
    expect(appendQuery('https://api.paystack.co/customer?perPage=50', { page: 2 })).toBe(
      'https://api.paystack.co/customer?perPage=50&page=2',
    );
  });
});
