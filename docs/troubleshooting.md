# Troubleshooting

Reference guide for exact error messages emitted by CloudWise and how to resolve them.

## `"DATABASE_URL is not configured"` / `"Database connection failed..."`

- **Source**: `src/lib/db.ts`, `scripts/check-db.ts`
- **Cause**: `DATABASE_URL` is missing, empty, still set to `your_neon_connection_string`, or unreachable over the network.
- **Fix**:
  1. Confirm `.env.local` exists in the repository root and contains your real Neon connection string (with SSL enabled).
  2. Run `npm run db:check` to confirm connectivity.
  3. On Vercel, verify `DATABASE_URL` is configured under Project Settings → Environment Variables and redeploy.

## `"Database unavailable. Check DATABASE_URL and run the migrations."` (HTTP 503)

- **Source**: `src/lib/api.ts` (`databaseError()`)
- **Cause**: Either the database is unreachable or the `scenarios` table does not exist yet.
- **Fix**:
  1. Run `npm run db:check`.
  2. Run `npm run db:migrate` to apply `001_create_scenarios.sql`.
  3. Check `GET /health` to confirm `"database": "connected"`.

## `"Migration failed. Check DATABASE_URL, network access and database permissions."`

- **Source**: `scripts/migrate.ts`
- **Cause**: Unreachable DB, invalid `DATABASE_URL_UNPOOLED` / `DATABASE_URL`, or missing DDL permissions (`CREATE TABLE`, `CREATE INDEX`).
- **Fix**: Verify the Neon branch is active, check credentials, and prefer the direct (unpooled) connection string in `DATABASE_URL_UNPOOLED`.

## `"Request body must be valid JSON."` (HTTP 400)

- **Source**: `src/lib/api.ts`
- **Cause**: Request body is empty, malformed JSON, or improperly escaped (common when sending inline JSON through PowerShell).
- **Fix**: Build a PowerShell hashtable and pipe through `ConvertTo-Json`, passing `-ContentType "application/json"`.

## `"Invalid workload."` (HTTP 400)

- **Source**: `src/lib/api.ts`
- **Cause**: One or more fields failed `workloadSchema` validation.
- **Fix**: Inspect the returned `details` array (`field` and `message`). Common causes: `trafficCurve` length ≠ 24, `users` non-integer or `<= 0`, empty `scenarioName`, or negative numbers.

## `"Invalid scenario ID."` (HTTP 400) / `"Scenario not found."` (HTTP 404)

- **Source**: `src/app/api/scenarios/[id]/route.ts`
- **Cause**: Non-UUID path parameter (`400`) or valid UUID not present in `scenarios` (`404`, e.g., already deleted).

## `"Server or database did not become ready"` (`npm run test:api`)

- **Source**: `scripts/test-api.ts`
- **Cause**: Either `npm run build` has not been run yet, or `GET /health` did not return HTTP `200` within 40 seconds.
- **Fix**: Run `npm run build`, confirm `npm run db:check` and `npm run db:migrate` succeed, then re-run `npm run test:api`.

## `commit_hash` Is `null` in `/health`

- **Source**: `src/lib/health.ts`
- **Cause**: Neither `GIT_COMMIT_SHA` nor `VERCEL_GIT_COMMIT_SHA` is set, and `git rev-parse HEAD` failed or timed out (common in minimal container images without `.git`).
- **Fix**: Set `GIT_COMMIT_SHA` explicitly if commit reporting is needed.
