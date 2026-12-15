import { PaystackClient, PaystackWebhookVerifier } from '@mrrmartin01/paystack-core';

/**
 * Standalone TypeScript usage (no NestJS).
 * Set PAYSTACK_SECRET_KEY before running against the live/test API.
 */
async function main(): Promise<void> {
  const secretKey = process.env.PAYSTACK_SECRET_KEY;
  if (!secretKey) {
    console.log('Set PAYSTACK_SECRET_KEY to run a live initialize call.');
    console.log('This example still demonstrates client + webhook construction.');
  }

  const paystack = new PaystackClient({
    secretKey: secretKey ?? 'sk_test_example_placeholder',
  });

  console.log('Client config:', paystack.getConfig());
  console.log('Available resources include transaction, customer, transfer, ...');

  if (secretKey) {
    const result = await paystack.transaction.initialize({
      email: process.env.PAYSTACK_DEMO_EMAIL ?? 'customer@example.com',
      amount: 50000,
      currency: 'GHS',
    });
    console.log('Initialize:', result.message, result.data.reference);
  }

  const webhookSecret = process.env.PAYSTACK_WEBHOOK_SECRET;
  if (webhookSecret) {
    const verifier = new PaystackWebhookVerifier({
      signingSecrets: [webhookSecret],
      legacySecretKey: secretKey,
    });
    console.log('Webhook verifier ready:', Boolean(verifier));
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
