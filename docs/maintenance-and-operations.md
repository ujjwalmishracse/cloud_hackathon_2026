# Maintenance and Operations

Notes for safely maintaining CloudWise while keeping its pricing model, schema, and documentation consistent.

## Known Limitations & Assumptions

- **Simulated Rates**: All rates in `src/config/cloudConfig.ts` are fictional ABES Cloud values in INR, not live AWS/Azure/GCP quotes.
- **Historical Snapshots**: Existing rows in `scenarios` store computed `cost_breakdown` and `elasticity_results` JSONB at creation time. Changing `cloudConfig.ts` affects **only newly created** scenarios.
- **No Load Testing Completed**: The 800-user target scenario has not been load-tested against Neon Free or serverless compute.
- **No Authentication**: All scenario CRUD endpoints and `/scenario/[id]` share links are public.
- **Single-Region / Single-Pool Design**: One `pg.Pool` (`max: 5`) per server process.
- **No Pagination**: `listScenarios()` returns `SELECT * FROM scenarios ORDER BY created_at DESC` without `LIMIT`/`OFFSET`. Add pagination if scenario volume grows large.

## Safe Parameter Updates

1. Edit `src/config/cloudConfig.ts` (never hardcode rates inside components or route handlers).
2. Update any assertions or documentation that reflect changed values:
   - `tests/workload.test.ts` (reads most constants dynamically, verify assertions still hold)
   - `docs/cost-calculation-model.md` (worked example numbers)
   - `docs/traffic-templates.md` (if template arrays change)
   - `src/config/README.md` (rate card table)
3. Run the verification checklist below.

## Adding a Database Migration

1. Do **not** modify `migrations/001_create_scenarios.sql`.
2. Add a new sequentially named file such as `migrations/002_<short_description>.sql`.
3. Update `src/lib/scenarios.ts`, `src/lib/workload.ts`, and `docs/data-model-and-schema.md` if columns or JSONB shapes change.
4. Test against a non-production database branch using `npm run db:migrate`.

## Pre-Release Verification Checklist

```powershell
npm run typecheck
npm run lint
npm test
npm run build
# With a configured, migrated database:
npm run db:check
npm run db:migrate
npm run test:api
```

## Dependency Maintenance

Before upgrading major versions (`next`, `react`, `recharts`, `zod`, `tailwindcss`), verify:
- `zod` v4 API compatibility (`z.uuid()` in `src/lib/workload.ts`).
- `next` 16 webpack flag compatibility (`--webpack` in `package.json`).
- `eslint-config-next` flat-config exports in `eslint.config.mjs`.
