import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ? Number(process.env.PORT) : 3001);
  console.log('nestjs-async-config listening — GET /payments/health');
}

bootstrap().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
