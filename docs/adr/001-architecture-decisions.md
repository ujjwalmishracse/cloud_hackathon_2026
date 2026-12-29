# ADR-001: CloudWise Technical Architecture Decisions

- **Status:** Accepted (reflects implemented codebase as of `2026-12-27`)
- **Scope:** Core runtime, persistence, validation, and testing stack

## Context

CloudWise requires a zero-cost-compatible full-stack web application that lets users model 24-hour workloads, compute deterministic cloud cost/elasticity estimates, persist scenarios in PostgreSQL, and support shareable URLs.

## Decisions Recorded in the Repository

1. **Next.js App Router with `--webpack` (`package.json`, `src/app/`)**
   - Combines React UI pages and Node.js REST route handlers in one repository, deployable directly to Vercel (`vercel.json`).
   - Explicit `--webpack` flag standardizes bundler behavior for both `dev` and `build`.

2. **Single Source of Truth Config (`src/config/cloudConfig.ts`)**
   - All rates, scaling parameters, and traffic templates live in one immutable (`as const`) TypeScript module consumed by the engine, UI, methodology page, and tests.

3. **Shared Deterministic Engine + Zod Validation (`src/lib/workload.ts`)**
   - Keeps `workloadSchema`, `recommend()`, and `calculate()` free of Node/DB imports so client validation on `/estimate` and server validation on `/api/estimate` cannot drift apart.

4. **Single-Table JSONB Snapshot Persistence (`migrations/001_create_scenarios.sql`)**
   - Stores raw workload inputs alongside computed `cost_breakdown` and `elasticity_results` JSONB so historical scenarios stay reproducible even if `cloudConfig.ts` changes later.
   - Single descending index on `created_at` optimizes the primary list view with minimal write overhead.

5. **Global Singleton `pg.Pool` with Small Pool Size (`src/lib/db.ts`)**
   - Caches the pool on `globalThis.cloudwisePool` with `max: 5` to reuse connections across hot reloads and reduce connection exhaustion on serverless hosts.

6. **Advisory-Locked Plain SQL Migrations (`scripts/migrate.ts`)**
   - Uses `pg_advisory_xact_lock(74209136)` and a `schema_migrations` table without introducing an ORM or external migration framework.

7. **Zero-Dependency Unit Tests + Self-Contained Live API Script**
   - Uses Node's built-in `node:test` and `node:assert/strict` (`tests/workload.test.ts`) via `tsx`, avoiding Jest/Vitest overhead.
   - `scripts/test-api.ts` spawns a real production server on a random loopback port to verify persistence across restarts and cleans up its own records.

## Consequences

- Minimal dependency footprint and straightforward local setup.
- Deliberate trade-offs documented in [`docs/security-and-privacy.md`](../security-and-privacy.md) and [`docs/maintenance-and-operations.md`](../maintenance-and-operations.md): no authentication, no pagination, and fictional linear rate tiers.
