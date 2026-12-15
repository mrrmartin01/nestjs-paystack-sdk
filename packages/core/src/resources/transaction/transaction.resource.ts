import type { RequestExecutor } from '../../http/request-executor.js';
import type { PaystackResponse } from '../../types/response.js';
import { encodePathSegment } from '../../utils/path.js';
import { TRANSACTION_PATHS } from './transaction.constants.js';
import type {
  ChargeAuthorizationRequest,
  ExportTransactionsData,
  ExportTransactionsQuery,
  InitializeTransactionData,
  InitializeTransactionRequest,
  ListTransactionsQuery,
  PartialDebitRequest,
  Transaction,
  TransactionTimelineData,
  TransactionTotalsData,
  TransactionTotalsQuery,
} from './transaction.types.js';

/**
 * Transactions API resource.
 * @see https://paystack.com/docs/api/transaction/
 */
export class TransactionResource {
  constructor(private readonly executor: RequestExecutor) {}

  /** Initialize a transaction from your backend. */
  initialize(
    body: InitializeTransactionRequest,
  ): Promise<PaystackResponse<InitializeTransactionData>> {
    return this.executor.execute({
      method: 'POST',
      path: TRANSACTION_PATHS.initialize,
      body,
    });
  }

  /** Confirm the status of a transaction. */
  verify(reference: string): Promise<PaystackResponse<Transaction>> {
    return this.executor.execute({
      method: 'GET',
      path: TRANSACTION_PATHS.verify(encodePathSegment(reference)),
    });
  }

  /** List transactions carried out on your integration. */
  list(query?: ListTransactionsQuery): Promise<PaystackResponse<Transaction[]>> {
    return this.executor.execute({
      method: 'GET',
      path: TRANSACTION_PATHS.list,
      ...(query !== undefined ? { query: query as Record<string, unknown> } : {}),
    });
  }

  /** Get details of a transaction. */
  fetch(id: string | number): Promise<PaystackResponse<Transaction>> {
    return this.executor.execute({
      method: 'GET',
      path: TRANSACTION_PATHS.fetch(encodePathSegment(id)),
    });
  }

  /** Charge a reusable authorization. */
  chargeAuthorization(body: ChargeAuthorizationRequest): Promise<PaystackResponse<Transaction>> {
    return this.executor.execute({
      method: 'POST',
      path: TRANSACTION_PATHS.chargeAuthorization,
      body,
    });
  }

  /** View the timeline of a transaction. */
  timeline(idOrReference: string | number): Promise<PaystackResponse<TransactionTimelineData>> {
    return this.executor.execute({
      method: 'GET',
      path: TRANSACTION_PATHS.timeline(encodePathSegment(idOrReference)),
    });
  }

  /** Total amount received on your account. */
  totals(query?: TransactionTotalsQuery): Promise<PaystackResponse<TransactionTotalsData>> {
    return this.executor.execute({
      method: 'GET',
      path: TRANSACTION_PATHS.totals,
      ...(query !== undefined ? { query: query as Record<string, unknown> } : {}),
    });
  }

  /** Export a list of transactions. */
  export(query?: ExportTransactionsQuery): Promise<PaystackResponse<ExportTransactionsData>> {
    return this.executor.execute({
      method: 'GET',
      path: TRANSACTION_PATHS.export,
      ...(query !== undefined ? { query: query as Record<string, unknown> } : {}),
    });
  }

  /** Retrieve part of a payment from a customer. */
  partialDebit(body: PartialDebitRequest): Promise<PaystackResponse<Transaction>> {
    return this.executor.execute({
      method: 'POST',
      path: TRANSACTION_PATHS.partialDebit,
      body,
    });
  }
}
