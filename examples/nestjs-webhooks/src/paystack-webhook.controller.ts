import { Controller, Post } from '@nestjs/common';
import { PaystackEvent, PaystackWebhook } from '@mrrmartin01/nestjs-paystack';
import type { PaystackWebhookEvent } from '@mrrmartin01/paystack-core';

@Controller('webhooks/paystack')
export class PaystackWebhookController {
  @Post()
  @PaystackWebhook()
  handle(@PaystackEvent() event: PaystackWebhookEvent) {
    // Acknowledge quickly; enqueue business work in real apps.
    if (event.event === 'charge.success') {
      // fulfillment / ledger update ...
    }

    return { received: true, event: event.event };
  }
}
