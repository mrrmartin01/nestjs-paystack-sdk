import { describe, expect, it } from 'vitest';
import { PACKAGE_NAME, PAYSTACK_CORE_VERSION } from '../src/index.js';

describe('@mrrmartin01/paystack-core', () => {
  it('exports package identity', () => {
    expect(PACKAGE_NAME).toBe('@mrrmartin01/paystack-core');
    expect(PAYSTACK_CORE_VERSION).toBe('0.1.0');
  });
});
