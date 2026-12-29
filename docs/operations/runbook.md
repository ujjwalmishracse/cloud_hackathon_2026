# Operational Runbook

Quick diagnostic steps for common CloudWise runtime and deployment incidents.

## Symptom 1: `/health` Returns HTTP `503` (`"database": "unavailable"`)

1. Verify `DATABASE_URL` is configured in the active environment (`.env.local` locally or Vercel Environment Variables in production).
2. Confirm the Neon branch is active (not paused/deleted) and SSL (`sslmode=require`) is preserved.
3. Run `npm run db:check` locally with the same credentials to confirm network reachability.
4. Check whether `pool` timeout (`8000 ms`) is being exceeded due to cold start or network latency.

## Symptom 2: `/health` Is `200`, But `/api/scenarios` or `POST /api/estimate` Returns `503`

1. Likely missing table/schema mismatch because `SELECT 1` succeeds while queries against `scenarios` fail.
2. Inspect applied migrations:
   ```sql
   SELECT name, applied_at FROM schema_migrations ORDER BY name;
   ```
3. Run `npm run db:migrate` to apply any pending SQL files (such as `001_create_scenarios.sql`).

## Symptom 3: Unexpected Connection Limits Under Load

1. Remember `src/lib/db.ts` limits each server instance to `max: 5` connections with `idleTimeoutMillis: 10000`.
2. Confirm `DATABASE_URL` points to Neon's **pooled** endpoint (not the direct unpooled endpoint).
3. Monitor active connections and query duration in the Neon Console dashboard.

## Symptom 4: `npm run db:migrate` Hangs or Fails

1. Check whether another migration process currently holds PostgreSQL advisory lock `74209136`.
2. Inspect active locks if necessary:
   ```sql
   SELECT pid, state, query FROM pg_stat_activity WHERE query LIKE '%pg_advisory_xact_lock%';
   ```
3. Confirm `DATABASE_URL_UNPOOLED` (if set) points to the same target database branch as `DATABASE_URL`.

## Symptom 5: Incorrect or `null` `commit_hash` in `/health`

1. Set `GIT_COMMIT_SHA` explicitly in deployment settings if `VERCEL_GIT_COMMIT_SHA` is unavailable.
2. Verify `GET /health` returns `Cache-Control: no-store` so upstream caches do not serve stale responses.
