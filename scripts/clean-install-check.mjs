#!/usr/bin/env node
/**
 * Packs both packages and verifies they install + import in a temporary project.
 * Does not publish to npm.
 */
import { cp, mkdtemp, readFile, rm, writeFile, mkdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

function run(command, args, cwd) {
  const result = spawnSync(command, args, {
    cwd,
    encoding: 'utf8',
    shell: process.platform === 'win32',
  });
  if (result.status !== 0) {
    console.error(result.stdout);
    console.error(result.stderr);
    throw new Error(`Command failed: ${command} ${args.join(' ')}`);
  }
  return result.stdout;
}

function lastPackFilename(stdout) {
  const lines = stdout
    .trim()
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const tgz = lines.find((line) => line.endsWith('.tgz')) ?? lines.at(-1);
  if (!tgz) {
    throw new Error(`Could not parse npm pack output:\n${stdout}`);
  }
  return tgz;
}

const temp = await mkdtemp(join(tmpdir(), 'paystack-sdk-clean-'));
console.log(`Clean install workspace: ${temp}`);

try {
  run('bun', ['run', 'build'], root);

  const staging = join(temp, 'staging');
  await mkdir(staging);

  const coreSrc = join(root, 'packages/core');
  const nestSrc = join(root, 'packages/nestjs');
  const coreStage = join(staging, 'core');
  const nestStage = join(staging, 'nestjs');

  await cp(coreSrc, coreStage, {
    recursive: true,
    filter: (source) => !source.includes('node_modules'),
  });
  await cp(nestSrc, nestStage, {
    recursive: true,
    filter: (source) => !source.includes('node_modules'),
  });

  const nestPkgPath = join(nestStage, 'package.json');
  const nestPkg = JSON.parse(await readFile(nestPkgPath, 'utf8'));
  nestPkg.dependencies = {
    ...nestPkg.dependencies,
    '@mrrmartin01/paystack-core': nestPkg.version,
  };
  await writeFile(nestPkgPath, `${JSON.stringify(nestPkg, null, 2)}\n`);

  const corePackName = lastPackFilename(
    run('npm', ['pack', '--pack-destination', temp], coreStage),
  );
  const nestPackName = lastPackFilename(
    run('npm', ['pack', '--pack-destination', temp], nestStage),
  );
  const coreTgz = join(temp, corePackName);
  const nestTgz = join(temp, nestPackName);

  const consumer = join(temp, 'consumer');
  await mkdir(consumer);
  await writeFile(
    join(consumer, 'package.json'),
    `${JSON.stringify(
      {
        name: 'paystack-sdk-clean-consumer',
        private: true,
        type: 'module',
      },
      null,
      2,
    )}\n`,
  );

  run(
    'npm',
    [
      'install',
      coreTgz,
      nestTgz,
      '@nestjs/common@^11',
      '@nestjs/core@^11',
      'reflect-metadata',
      'rxjs',
    ],
    consumer,
  );

  await writeFile(
    join(consumer, 'check.mjs'),
    `
import { PaystackClient, PaystackWebhookVerifier } from '@mrrmartin01/paystack-core';
import { PaystackModule, PaystackService } from '@mrrmartin01/nestjs-paystack';

if (!PaystackClient || !PaystackWebhookVerifier) throw new Error('core imports failed');
if (!PaystackModule || !PaystackService) throw new Error('nestjs imports failed');
console.log('clean-install imports OK');
`,
  );

  run('node', ['check.mjs'], consumer);
  console.log('Clean install check passed');
} finally {
  await rm(temp, { recursive: true, force: true });
}
