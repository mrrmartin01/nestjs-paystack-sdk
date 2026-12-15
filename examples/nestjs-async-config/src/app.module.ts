import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PaystackModule } from '@mrrmartin01/nestjs-paystack';
import { PaymentsController } from './payments.controller.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PaystackModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secretKey: config.get<string>('PAYSTACK_SECRET_KEY') ?? 'sk_test_example_placeholder',
        timeout: Number(config.get<string>('PAYSTACK_TIMEOUT') ?? 10_000),
        webhook: {
          signingSecrets: config.get<string>('PAYSTACK_WEBHOOK_SECRET')
            ? [config.getOrThrow<string>('PAYSTACK_WEBHOOK_SECRET')]
            : [],
        },
      }),
    }),
  ],
  controllers: [PaymentsController],
})
export class AppModule {}
