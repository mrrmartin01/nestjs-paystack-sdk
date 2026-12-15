# Contributing

Thanks for contributing to the NestJS Paystack SDK.

## Setup

1. Install [Bun](https://bun.sh) `>=1.1` and Node.js `>=20`.
2. Clone the repository.
3. Run `bun install` from the repo root.

## Branch and pull request workflow

1. Create a feature branch from `main`.
2. Keep changes focused on one milestone concern when possible.
3. Ensure `bun run format:check`, `bun run lint`, `bun run typecheck`, `bun run test`, and `bun run build` pass.
4. Update `IMPLEMENTATION_STATUS.md` and relevant docs when behavior or coverage changes.
5. Open a pull request with a clear summary and test plan.

## Coding standards

- TypeScript strict mode; no unnecessary `any`.
- Core must not import NestJS packages.
- Preserve Paystack wire-format field names.
- Do not invent undocumented endpoints or response fields.
- Add tests for every new public endpoint mapping and NestJS provider path.
- Add JSDoc to public APIs.

## Commits

Use clear, imperative commit messages focused on why the change exists. Follow Semantic Versioning for public API impact.

## Release workflow

Releases are manual. Before publishing:

1. Confirm CI is green (`format:check`, `lint`, `typecheck`, `examples:typecheck`, `test`, `test:coverage`, `build`, `verify:exports`, `verify:clean-install`).
2. Finalize `CHANGELOG.md` and set the release date under `[0.1.0]` (or the next version).
3. Confirm NestJS depends on a publishable Core semver (not `workspace:*`).
4. Verify npm scope permissions for `@mrrmartin01` (`npm whoami`).
5. Publish Core first: `npm publish --access public` from `packages/core`.
6. Publish NestJS after Core is on the registry: `npm publish --access public` from `packages/nestjs`.
7. Tag the release (`v0.1.0`) and create a GitHub Release.

Never commit npm tokens or production Paystack credentials.
