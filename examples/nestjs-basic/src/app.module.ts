import { Module } from '@nestjs/common';
import { PaystackModule } from '@mrrmartin01/nestjs-paystack';
import { PaymentsController } from './payments.controller.js';

@Module({
  imports: [
    PaystackModule.forRoot({
      secretKey: process.env.PAYSTACK_SECRET_KEY ?? 'sk_test_example_placeholder',
      isGlobal: true,
    }),
  ],
  controllers: [PaymentsController],
})
export class AppModule {}
