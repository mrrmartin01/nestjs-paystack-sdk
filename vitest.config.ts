import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  esbuild: {
    tsconfigRaw: {
      compilerOptions: {
        experimentalDecorators: true,
        emitDecoratorMetadata: true,
      },
    },
  },
  resolve: {
    alias: {
      '@mrrmartin01/paystack-core': path.join(rootDir, 'packages/core/src/index.ts'),
      '@mrrmartin01/nestjs-paystack': path.join(rootDir, 'packages/nestjs/src/index.ts'),
    },
  },
  test: {
    include: ['packages/*/tests/**/*.{test,spec}.ts'],
    environment: 'node',
    globals: false,
    passWithNoTests: false,
    setupFiles: [path.join(rootDir, 'vitest.setup.ts')],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov'],
      include: [
        'packages/core/src/http/**/*.ts',
        'packages/core/src/config/**/*.ts',
        'packages/core/src/errors/**/*.ts',
        'packages/core/src/webhooks/**/*.ts',
        'packages/core/src/utils/**/*.ts',
        'packages/nestjs/src/**/*.ts',
      ],
      exclude: [
        '**/*.d.ts',
        '**/index.ts',
        '**/interfaces/**',
        '**/http/request.ts',
        '**/webhooks/events.ts',
        '**/webhooks/types.ts',
      ],
      thresholds: {
        // Webhook verification is a security-critical surface.
        'packages/core/src/webhooks/**/*.ts': {
          statements: 90,
          branches: 85,
          functions: 90,
          lines: 90,
        },
        // Shared HTTP pipeline floor (adapters include hard-to-hit transport edge cases).
        'packages/core/src/http/**/*.ts': {
          statements: 65,
          branches: 55,
          functions: 80,
          lines: 65,
        },
      },
    },
  },
});
