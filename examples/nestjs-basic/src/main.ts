import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ? Number(process.env.PORT) : 3000);
  console.log('nestjs-basic listening — GET /payments/health');
}

bootstrap().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
