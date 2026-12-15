import type { RequestExecutor } from '../../http/request-executor.js';
import type { PaystackResponse } from '../../types/response.js';
import { encodePathSegment } from '../../utils/path.js';
import { CUSTOMER_PATHS } from './customer.constants.js';
import type {
  CreateCustomerRequest,
  Customer,
  DeactivateAuthorizationRequest,
  DirectDebitActivationChargeRequest,
  InitializeCustomerAuthorizationData,
  InitializeCustomerAuthorizationRequest,
  InitializeDirectDebitRequest,
  ListCustomersQuery,
  MandateAuthorization,
  SetCustomerRiskActionRequest,
  UpdateCustomerRequest,
  ValidateCustomerRequest,
  VerifyCustomerAuthorizationData,
} from './customer.types.js';

/**
 * Customers API resource.
 * @see https://paystack.com/docs/api/customer/
 */
export class CustomerResource {
  constructor(private readonly executor: RequestExecutor) {}

  /** Create a customer on your integration. */
  create(body: CreateCustomerRequest): Promise<PaystackResponse<Customer>> {
    return this.executor.execute({
      method: 'POST',
      path: CUSTOMER_PATHS.create,
      body,
    });
  }

  /** List customers available on your integration. */
  list(query?: ListCustomersQuery): Promise<PaystackResponse<Customer[]>> {
    return this.executor.execute({
      method: 'GET',
      path: CUSTOMER_PATHS.list,
      ...(query !== undefined ? { query: query as Record<string, unknown> } : {}),
    });
  }

  /** Get details of a customer by email or customer code. */
  fetch(emailOrCode: string): Promise<PaystackResponse<Customer>> {
    return this.executor.execute({
      method: 'GET',
      path: CUSTOMER_PATHS.fetch(encodePathSegment(emailOrCode)),
    });
  }

  /** Update a customer's details. */
  update(code: string, body: UpdateCustomerRequest): Promise<PaystackResponse<Customer>> {
    return this.executor.execute({
      method: 'PUT',
      path: CUSTOMER_PATHS.update(encodePathSegment(code)),
      body,
    });
  }

  /** Validate a customer's identity. */
  validate(code: string, body: ValidateCustomerRequest): Promise<PaystackResponse<unknown>> {
    return this.executor.execute({
      method: 'POST',
      path: CUSTOMER_PATHS.validate(encodePathSegment(code)),
      body,
    });
  }

  /** Whitelist or blacklist a customer. */
  setRiskAction(body: SetCustomerRiskActionRequest): Promise<PaystackResponse<Customer>> {
    return this.executor.execute({
      method: 'POST',
      path: CUSTOMER_PATHS.setRiskAction,
      body,
    });
  }

  /** Initiate a reusable authorization for recurring transactions. */
  initializeAuthorization(
    body: InitializeCustomerAuthorizationRequest,
  ): Promise<PaystackResponse<InitializeCustomerAuthorizationData>> {
    return this.executor.execute({
      method: 'POST',
      path: CUSTOMER_PATHS.initializeAuthorization,
      body,
    });
  }

  /** Check the status of an authorization request. */
  verifyAuthorization(
    reference: string,
  ): Promise<PaystackResponse<VerifyCustomerAuthorizationData>> {
    return this.executor.execute({
      method: 'GET',
      path: CUSTOMER_PATHS.verifyAuthorization(encodePathSegment(reference)),
    });
  }

  /** Initialize Direct Debit account linking for a customer. */
  initializeDirectDebit(
    id: string | number,
    body: InitializeDirectDebitRequest,
  ): Promise<PaystackResponse<InitializeCustomerAuthorizationData>> {
    return this.executor.execute({
      method: 'POST',
      path: CUSTOMER_PATHS.initializeDirectDebit(encodePathSegment(id)),
      body,
    });
  }

  /** Trigger an activation charge on an inactive mandate. */
  directDebitActivationCharge(
    id: string | number,
    body: DirectDebitActivationChargeRequest,
  ): Promise<PaystackResponse<unknown>> {
    return this.executor.execute({
      method: 'PUT',
      path: CUSTOMER_PATHS.directDebitActivationCharge(encodePathSegment(id)),
      body,
    });
  }

  /** List direct debit mandate authorizations for a customer. */
  listMandateAuthorizations(
    id: string | number,
  ): Promise<PaystackResponse<MandateAuthorization[]>> {
    return this.executor.execute({
      method: 'GET',
      path: CUSTOMER_PATHS.mandateAuthorizations(encodePathSegment(id)),
    });
  }

  /** Deactivate an authorization. */
  deactivateAuthorization(
    body: DeactivateAuthorizationRequest,
  ): Promise<PaystackResponse<unknown>> {
    return this.executor.execute({
      method: 'POST',
      path: CUSTOMER_PATHS.deactivateAuthorization,
      body,
    });
  }
}
