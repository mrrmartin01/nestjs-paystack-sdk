import { describe, expect, it } from 'vitest';
import {
  NESTJS_PAYSTACK_VERSION,
  PACKAGE_NAME,
  PAYSTACK_CORE_PACKAGE_NAME,
  PAYSTACK_CORE_VERSION,
} from '../src/index.js';

describe('@mrrmartin01/nestjs-paystack', () => {
  it('exports package identity', () => {
    expect(PACKAGE_NAME).toBe('@mrrmartin01/nestjs-paystack');
    expect(NESTJS_PAYSTACK_VERSION).toBe('0.1.0');
  });

  it('resolves the Core workspace dependency', () => {
    expect(PAYSTACK_CORE_PACKAGE_NAME).toBe('@mrrmartin01/paystack-core');
    expect(PAYSTACK_CORE_VERSION).toBe('0.1.0');
  });
});
