#!/usr/bin/env node
import { access } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const requiredFiles = [
  'packages/core/dist/index.js',
  'packages/core/dist/index.d.ts',
  'packages/nestjs/dist/index.js',
  'packages/nestjs/dist/index.d.ts',
];

for (const relative of requiredFiles) {
  const absolute = join(root, relative);
  try {
    await access(absolute);
  } catch {
    console.error(`Missing build artifact: ${relative}`);
    process.exit(1);
  }
}

const coreUrl = pathToFileURL(join(root, 'packages/core/dist/index.js')).href;
const nestUrl = pathToFileURL(join(root, 'packages/nestjs/dist/index.js')).href;

const core = await import(coreUrl);
const nest = await import(nestUrl);

const requiredCore = [
  'PaystackClient',
  'PaystackWebhookVerifier',
  'FetchAdapter',
  'PAYSTACK_CORE_VERSION',
];
const requiredNest = [
  'PaystackModule',
  'PaystackService',
  'PaystackWebhookGuard',
  'PaystackWebhook',
  'PaystackEvent',
  'NESTJS_PAYSTACK_VERSION',
];

for (const key of requiredCore) {
  if (!(key in core)) {
    console.error(`Core export missing: ${key}`);
    process.exit(1);
  }
}

for (const key of requiredNest) {
  if (!(key in nest)) {
    console.error(`NestJS export missing: ${key}`);
    process.exit(1);
  }
}

console.log('Package exports OK');
console.log(`  core=${core.PAYSTACK_CORE_VERSION}`);
console.log(`  nestjs=${nest.NESTJS_PAYSTACK_VERSION}`);
