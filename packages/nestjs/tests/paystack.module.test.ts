import { Injectable, Module } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import {
  type HttpAdapter,
  type HttpRequest,
  type HttpResponse,
  type PaystackOptions,
  PaystackClient,
  PaystackValidationError,
} from '@mrrmartin01/paystack-core';
import { describe, expect, it } from 'vitest';
import {
  PAYSTACK_CLIENT,
  PAYSTACK_HTTP_ADAPTER,
  PAYSTACK_OPTIONS,
  PaystackModule,
  type PaystackOptionsFactory,
  PaystackService,
} from '../src/index.js';

class MockAdapter implements HttpAdapter {
  readonly calls: HttpRequest[] = [];

  async request<T>(request: HttpRequest): Promise<HttpResponse<T>> {
    this.calls.push(request);
    return {
      status: 200,
      headers: new Headers({ 'content-type': 'application/json' }),
      data: {
        status: true,
        message: 'OK',
        data: { ok: true },
      } as T,
    };
  }
}

describe('PaystackModule.forRoot', () => {
  it('registers client, service, and options providers', async () => {
    const adapter = new MockAdapter();
    const moduleRef = await Test.createTestingModule({
      imports: [
        PaystackModule.forRoot({
          secretKey: 'sk_test_sync',
          timeout: 12_000,
          adapter,
        }),
      ],
    }).compile();

    const service = moduleRef.get(PaystackService);
    const client = moduleRef.get<PaystackClient>(PAYSTACK_CLIENT);
    const options = moduleRef.get<PaystackOptions>(PAYSTACK_OPTIONS);
    const injectedAdapter = moduleRef.get<HttpAdapter | undefined>(PAYSTACK_HTTP_ADAPTER);

    expect(service).toBeInstanceOf(PaystackService);
    expect(client).toBeInstanceOf(PaystackClient);
    expect(options.secretKey).toBe('sk_test_sync');
    expect(options.timeout).toBe(12_000);
    expect(injectedAdapter).toBe(adapter);
    expect(service.transaction).toBe(client.transaction);
    expect(service.customer).toBe(client.customer);
    expect(service.refund).toBe(client.refund);
    expect(service.transfer).toBe(client.transfer);
    expect(service.plan).toBe(client.plan);
    expect(service.preauthorization).toBe(client.preauthorization);

    await service.transaction.list({ page: 1 });
    expect(adapter.calls[0]?.url).toContain('/transaction?page=1');
    expect(adapter.calls[0]?.headers?.Authorization).toBe('Bearer sk_test_sync');

    await moduleRef.close();
  });

  it('supports isGlobal registration', async () => {
    @Module({
      imports: [
        PaystackModule.forRoot({
          secretKey: 'sk_test_global',
          adapter: new MockAdapter(),
          isGlobal: true,
        }),
      ],
    })
    class RootModule {}

    @Module({})
    class FeatureModule {}

    const moduleRef = await Test.createTestingModule({
      imports: [RootModule, FeatureModule],
    }).compile();

    const feature = moduleRef.select(FeatureModule);
    expect(feature.get(PaystackService)).toBeInstanceOf(PaystackService);

    await moduleRef.close();
  });

  it('fails fast on invalid configuration', () => {
    expect(() =>
      PaystackModule.forRoot({
        secretKey: '',
      }),
    ).toThrow(PaystackValidationError);
  });
});

describe('PaystackModule.forRootAsync', () => {
  it('supports useFactory with inject', async () => {
    const adapter = new MockAdapter();
    const CONFIG = Symbol('CONFIG');

    @Module({
      providers: [{ provide: CONFIG, useValue: 'sk_test_factory' }],
      exports: [CONFIG],
    })
    class ConfigHostModule {}

    const moduleRef = await Test.createTestingModule({
      imports: [
        PaystackModule.forRootAsync({
          imports: [ConfigHostModule],
          inject: [CONFIG],
          useFactory: (secretKey: unknown) => ({
            secretKey: String(secretKey),
            adapter,
            timeout: 5000,
          }),
        }),
      ],
    }).compile();

    const options = moduleRef.get<PaystackOptions>(PAYSTACK_OPTIONS);
    const service = moduleRef.get(PaystackService);
    expect(options.secretKey).toBe('sk_test_factory');
    expect(options.timeout).toBe(5000);
    expect(service.rawClient).toBeInstanceOf(PaystackClient);

    await moduleRef.close();
  });

  it('supports useClass', async () => {
    const adapter = new MockAdapter();

    @Injectable()
    class PaystackConfigService implements PaystackOptionsFactory {
      createPaystackOptions() {
        return {
          secretKey: 'sk_test_class',
          adapter,
        };
      }
    }

    const moduleRef = await Test.createTestingModule({
      imports: [
        PaystackModule.forRootAsync({
          useClass: PaystackConfigService,
        }),
      ],
    }).compile();

    const options = moduleRef.get<PaystackOptions>(PAYSTACK_OPTIONS);
    expect(options.secretKey).toBe('sk_test_class');
    expect(moduleRef.get(PaystackService).charge).toBeDefined();

    await moduleRef.close();
  });

  it('supports useExisting', async () => {
    const adapter = new MockAdapter();

    @Injectable()
    class ExistingConfig implements PaystackOptionsFactory {
      createPaystackOptions() {
        return {
          secretKey: 'sk_test_existing',
          adapter,
        };
      }
    }

    @Module({
      providers: [ExistingConfig],
      exports: [ExistingConfig],
    })
    class ExistingConfigModule {}

    const moduleRef = await Test.createTestingModule({
      imports: [
        PaystackModule.forRootAsync({
          imports: [ExistingConfigModule],
          useExisting: ExistingConfig,
        }),
      ],
    }).compile();

    expect(moduleRef.get<PaystackOptions>(PAYSTACK_OPTIONS).secretKey).toBe('sk_test_existing');
    await moduleRef.close();
  });

  it('injects a custom adapter through async options', async () => {
    const adapter = new MockAdapter();

    const moduleRef = await Test.createTestingModule({
      imports: [
        PaystackModule.forRootAsync({
          useFactory: () => ({
            secretKey: 'sk_test_adapter',
            adapter,
          }),
        }),
      ],
    }).compile();

    expect(moduleRef.get(PAYSTACK_HTTP_ADAPTER)).toBe(adapter);
    await moduleRef.get(PaystackService).customer.list();
    expect(adapter.calls[0]?.url).toContain('/customer');

    await moduleRef.close();
  });

  it('fails on invalid async configuration when the client is created', async () => {
    await expect(
      Test.createTestingModule({
        imports: [
          PaystackModule.forRootAsync({
            useFactory: () => ({
              secretKey: '   ',
            }),
          }),
        ],
      })
        .compile()
        .then(async (moduleRef) => {
          try {
            await moduleRef.resolve(PAYSTACK_CLIENT);
          } finally {
            await moduleRef.close();
          }
        }),
    ).rejects.toBeInstanceOf(PaystackValidationError);
  });
});
