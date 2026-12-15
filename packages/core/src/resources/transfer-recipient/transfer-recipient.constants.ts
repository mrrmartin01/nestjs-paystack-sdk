export const TRANSFER_RECIPIENT_PATHS = {
  create: '/transferrecipient',
  bulk: '/transferrecipient/bulk',
  list: '/transferrecipient',
  fetch: (idOrCode: string) => `/transferrecipient/${idOrCode}`,
  update: (idOrCode: string) => `/transferrecipient/${idOrCode}`,
  delete: (idOrCode: string) => `/transferrecipient/${idOrCode}`,
} as const;
