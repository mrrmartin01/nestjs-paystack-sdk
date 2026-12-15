import { Controller, Get } from '@nestjs/common';
import { PaystackService } from '@mrrmartin01/nestjs-paystack';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paystack: PaystackService) {}

  @Get('health')
  health() {
    return {
      ok: true,
      mode: 'forRootAsync',
      resources: {
        transaction: Boolean(this.paystack.transaction),
        customer: Boolean(this.paystack.customer),
        transfer: Boolean(this.paystack.transfer),
      },
    };
  }
}
