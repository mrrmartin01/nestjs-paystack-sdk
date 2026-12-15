export const TRANSACTION_PATHS = {
  initialize: '/transaction/initialize',
  verify: (reference: string) => `/transaction/verify/${reference}`,
  list: '/transaction',
  fetch: (id: string) => `/transaction/${id}`,
  chargeAuthorization: '/transaction/charge_authorization',
  timeline: (idOrReference: string) => `/transaction/timeline/${idOrReference}`,
  totals: '/transaction/totals',
  export: '/transaction/export',
  partialDebit: '/transaction/partial_debit',
} as const;
