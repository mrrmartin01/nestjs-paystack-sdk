/**
 * Known Paystack webhook event names from the official docs.
 * Undocumented event names remain representable via the broader string union.
 */
export type PaystackWebhookEventName =
  | 'charge.dispute.create'
  | 'charge.dispute.remind'
  | 'charge.dispute.resolve'
  | 'charge.success'
  | 'customeridentification.failed'
  | 'customeridentification.success'
  | 'dedicatedaccount.assign.failed'
  | 'dedicatedaccount.assign.success'
  | 'invoice.create'
  | 'invoice.payment_failed'
  | 'invoice.update'
  | 'paymentrequest.pending'
  | 'paymentrequest.success'
  | 'refund.failed'
  | 'refund.pending'
  | 'refund.processed'
  | 'refund.processing'
  | 'subscription.create'
  | 'subscription.disable'
  | 'subscription.expiring_cards'
  | 'subscription.not_renew'
  | 'transfer.failed'
  | 'transfer.success'
  | 'transfer.reversed'
  | 'ping'
  | (string & {});

/**
 * Webhook event envelope. Payload schemas vary; `data` stays loosely typed
 * where official documentation is incomplete.
 */
export interface PaystackWebhookEvent<TData = unknown> {
  event: PaystackWebhookEventName;
  data: TData;
  [key: string]: unknown;
}
