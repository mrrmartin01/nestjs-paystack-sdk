export const TRANSFER_PATHS = {
  initiate: '/transfer',
  finalize: '/transfer/finalize_transfer',
  bulk: '/transfer/bulk',
  list: '/transfer',
  fetch: (idOrCode: string) => `/transfer/${idOrCode}`,
  verify: (reference: string) => `/transfer/verify/${reference}`,
} as const;
