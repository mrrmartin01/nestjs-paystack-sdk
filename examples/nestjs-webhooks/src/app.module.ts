import { Module } from '@nestjs/common';
import { PaystackModule } from '@mrrmartin01/nestjs-paystack';
import { PaystackWebhookController } from './paystack-webhook.controller.js';

@Module({
  imports: [
    PaystackModule.forRoot({
      secretKey: process.env.PAYSTACK_SECRET_KEY ?? 'sk_test_example_placeholder',
      webhook: {
        signingSecrets: process.env.PAYSTACK_WEBHOOK_SECRET
          ? [process.env.PAYSTACK_WEBHOOK_SECRET]
          : ['whsec_example_placeholder'],
      },
      isGlobal: true,
    }),
  ],
  controllers: [PaystackWebhookController],
})
export class AppModule {}
