# Error Catalog

Complete inventory of user-facing, API, and CLI error messages emitted by CloudWise.

## HTTP API Errors

| Status | Exact JSON Body | Emitted By | Trigger |
|---|---|---|---|
| `400` | `{ "error": "Request body must be valid JSON." }` | `src/lib/api.ts` | Malformed or empty JSON body on `POST /api/estimate` or `POST /api/scenarios`. |
| `400` | `{ "error": "Invalid workload.", "details": [{ "field", "message" }] }` | `src/lib/api.ts` | `workloadSchema.safeParse()` fails. |
| `400` | `{ "error": "Invalid scenario ID." }` | `src/app/api/scenarios/[id]/route.ts` | `[id]` fails `idSchema` (`z.uuid()`). |
| `404` | `{ "error": "Scenario not found." }` | `src/app/api/scenarios/[id]/route.ts` | Valid UUID has no matching row on `GET` or `DELETE`. |
| `503` | `{ "error": "Database unavailable. Check DATABASE_URL and run the migrations." }` | `src/lib/api.ts` (`databaseError()`) | Any database throw during query/insert/delete. |
| `503` | `{ "application": "ok", "database": "unavailable", ... }` | `src/lib/health.ts` | `SELECT 1` fails on `GET /health` or `GET /api/health`. |

## Client UI Errors

| Message | Component / Page | Cause |
|---|---|---|
| `"Complete all numeric fields."` | `src/app/estimate/page.tsx` | One or more numeric inputs (including any hour `00:00`–`23:00`) is blank. |
| `"Unable to save estimate."` | `src/app/estimate/page.tsx` | Fallback when POST fails without a JSON `error` field. |
| `"Unable to load scenarios."` | `src/components/ScenarioList.tsx` | Fallback when `GET /api/scenarios` fails. |
| `"Delete failed."` | `src/components/ScenarioList.tsx` | Fallback when `DELETE /api/scenarios/[id]` fails. |
| `"Unable to load scenario."` | `src/components/ScenarioDetail.tsx` | Fallback when `GET /api/scenarios/[id]` fails. |
| `"Choose two different scenarios."` | `src/app/compare/page.tsx` | User selected the same scenario in both dropdowns (info notice). |

## Internal / CLI Script Errors

| Message | Source | Exit Code |
|---|---|---|
| `"DATABASE_URL is not configured"` | `src/lib/db.ts` (`getPool()`) | Thrown (caught by callers) |
| `"Database connection failed. Check DATABASE_URL and network access."` | `scripts/check-db.ts` | `1` |
| `"Migration failed. Check DATABASE_URL, network access and database permissions."` | `scripts/migrate.ts` | `1` |
| `"Could not allocate a port"` | `scripts/test-api.ts` | `1` |
| `"Next.js exited before startup"` | `scripts/test-api.ts` | `1` |
| `"Server or database did not become ready"` | `scripts/test-api.ts` | `1` |
| `"Live API test failed: <message>"` | `scripts/test-api.ts` | `1` |
