export const CHARGE_PATHS = {
  create: '/charge',
  submitPin: '/charge/submit_pin',
  submitOtp: '/charge/submit_otp',
  submitPhone: '/charge/submit_phone',
  submitBirthday: '/charge/submit_birthday',
  submitAddress: '/charge/submit_address',
  check: (reference: string) => `/charge/${reference}`,
} as const;
