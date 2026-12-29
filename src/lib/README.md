# Core Libraries (`src/lib`)

This directory contains CloudWise's validation schemas, deterministic pricing and elasticity engine, PostgreSQL data-access layer, shared API helpers, and health-check handler.

## Module Overview

| File | Environment | Responsibility |
|---|---|---|
| `workload.ts` | Shared (client & server) | Zod schemas (`workloadSchema`, `idSchema`), `instances()`, `recommend()`, `calculate()`, and TypeScript types (`Workload`, `Calculation`, `Scenario`). |
| `db.ts` | Server only | Lazily creates and caches a singleton `pg.Pool` on `globalThis.cloudwisePool`. |
| `scenarios.ts` | Server only | CRUD functions against the `scenarios` table (`saveScenario`, `listScenarios`, `getScenario`, `deleteScenario`). |
| `api.ts` | Server only | Shared `createScenarioResponse()` handler and sanitized `databaseError()` HTTP 503 response. |
| `health.ts` | Server only | Health check handler returning app status, DB connectivity, `roll_no`, `problem`, and `commit_hash`. |

## Key Exports

### `workload.ts`
- `workloadSchema`: Validates incoming workload payloads (name length 1–120, positive integer users, non-negative finite storage/transfer/traffic, 24-element traffic array, hosting preference enum with `"managed"` default, `sharedOrganizations` boolean with `false` default).
- `idSchema`: Validates UUID strings using `z.uuid()`.
- `instances(traffic, capacity)`: Computes `Math.max(minInstances, Math.ceil(traffic / (capacity * utilization)))`.
- `recommend(w)`: Returns `{ service, deployment, reason }`.
- `calculate(w)`: Returns `{ recommendation, costs, elasticity }`.

### `db.ts`
- `getPool()`: Requires `process.env.DATABASE_URL` (rejecting empty or placeholder values) and initializes a `pg.Pool` with `max: 5`, `connectionTimeoutMillis: 8000`, and `idleTimeoutMillis: 10000`.

### `scenarios.ts`
- Uses `node:crypto` `randomUUID()` for new scenario IDs and parameterized SQL queries (`$1`, `$2`, ...).
- Converts snake_case PostgreSQL rows to camelCase `Scenario` objects via `fromRow()`.

### `api.ts`
- `createScenarioResponse(request)`: Parses JSON, validates with `workloadSchema`, saves the scenario, and returns HTTP `201` with `{ scenario, costBreakdown }`.
- `databaseError()`: Returns HTTP `503` without exposing raw database driver errors or connection strings.

### `health.ts`
- Checks `SELECT 1` via `getPool()`.
- Resolves `commit_hash` from `GIT_COMMIT_SHA`, `VERCEL_GIT_COMMIT_SHA`, or `git rev-parse HEAD` (2-second timeout), returning `null` if unavailable.
- Sets `Cache-Control: no-store` on every response.

## Server-Only Boundary

Only `workload.ts` should be imported by Client Components (`"use client"`). `db.ts`, `scenarios.ts`, `api.ts`, and `health.ts` rely on Node.js APIs or server environment variables and are imported only by route handlers and scripts.
