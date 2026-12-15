export const CUSTOMER_PATHS = {
  create: '/customer',
  list: '/customer',
  fetch: (emailOrCode: string) => `/customer/${emailOrCode}`,
  update: (code: string) => `/customer/${code}`,
  validate: (code: string) => `/customer/${code}/identification`,
  setRiskAction: '/customer/set_risk_action',
  initializeAuthorization: '/customer/authorization/initialize',
  verifyAuthorization: (reference: string) => `/customer/authorization/verify/${reference}`,
  initializeDirectDebit: (id: string) => `/customer/${id}/initialize-direct-debit`,
  directDebitActivationCharge: (id: string) => `/customer/${id}/directdebit-activation-charge`,
  mandateAuthorizations: (id: string) => `/customer/${id}/directdebit-mandate-authorizations`,
  deactivateAuthorization: '/customer/authorization/deactivate',
} as const;
