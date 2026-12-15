export const REFUND_PATHS = {
  create: '/refund',
  retry: (id: string) => `/refund/retry_with_customer_details/${id}`,
  list: '/refund',
  fetch: (id: string) => `/refund/${id}`,
} as const;
