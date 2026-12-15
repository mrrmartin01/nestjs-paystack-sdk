import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap(): Promise<void> {
  // rawBody: true preserves bytes required for Paystack-Signature verification.
  const app = await NestFactory.create(AppModule, { rawBody: true });
  await app.listen(process.env.PORT ? Number(process.env.PORT) : 3002);
  console.log('nestjs-webhooks listening — POST /webhooks/paystack');
}

bootstrap().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
