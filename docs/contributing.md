# Contributing

Guidelines for contributing code or documentation changes to CloudWise.

## Core Principles

1. **Preserve Existing Behavior**: Keep calculation logic in `src/lib/workload.ts` deterministic and side-effect free.
2. **Single Source of Truth**: Keep all rates, thresholds, and workload templates in `src/config/cloudConfig.ts`.
3. **Never Commit Secrets**: Never stage `.env`, `.env.local`, `.vercel/`, `.neon`, or real database URLs.
4. **Immutable Migrations**: Add new numbered SQL files in `migrations/` instead of editing previously applied migrations.
5. **Respect Server/Client Boundaries**: Do not import `src/lib/db.ts`, `src/lib/scenarios.ts`, `src/lib/api.ts`, or `src/lib/health.ts` into Client Components (`"use client"`).

## Local Development Workflow

1. Follow [Setup and Installation](./setup-and-installation.md).
2. Make small, focused changes with clear, descriptive commit messages.
3. Add or update unit tests in `tests/workload.test.ts` whenever modifying validation, recommendation, cost, or elasticity logic.
4. Update the relevant file(s) in `docs/` or module `README.md` files when behavior, API contracts, schemas, or scripts change.

## Required Verification Before Pushing

```powershell
npm run typecheck
npm run lint
npm test
npm run build
```

If your change touches API routes, database queries, or migrations, also run:

```powershell
npm run db:check
npm run db:migrate
npm run test:api
```

## Documentation Standards

- Use clear Markdown headings, concise tables, and accurate code/path references.
- Verify numerical examples directly against `src/config/cloudConfig.ts` and `src/lib/workload.ts`.
- Do not document unimplemented features or external services not used by the repository.
