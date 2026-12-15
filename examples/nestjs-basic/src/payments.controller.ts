import { Controller, Get, Query } from '@nestjs/common';
import { PaystackService } from '@mrrmartin01/nestjs-paystack';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paystack: PaystackService) {}

  @Get('health')
  health() {
    return {
      ok: true,
      hasTransactionApi: typeof this.paystack.transaction.initialize === 'function',
    };
  }

  @Get('initialize-demo')
  async initializeDemo(@Query('email') email = 'customer@example.com') {
    if (!process.env.PAYSTACK_SECRET_KEY) {
      return {
        skipped: true,
        reason: 'Set PAYSTACK_SECRET_KEY to call Paystack',
      };
    }

    const result = await this.paystack.transaction.initialize({
      email,
      amount: 50000,
      currency: 'GHS',
    });

    return {
      message: result.message,
      authorization_url: result.data.authorization_url,
      reference: result.data.reference,
    };
  }
}
