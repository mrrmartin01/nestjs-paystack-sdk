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

Releases are not automated in Milestone 1. Before publishing:

1. Confirm CI is green.
2. Update `CHANGELOG.md`.
3. Verify npm scope permissions for `@mrrmartin01`.
4. Publish Core first: `npm publish --access public` from `packages/core`.
5. Publish NestJS after Core is available: `npm publish --access public` from `packages/nestjs`.
6. Tag the release in Git.

Never commit npm tokens or production Paystack credentials.
