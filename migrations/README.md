# Database Migrations (`migrations`)

This directory stores ordered, plain SQL migration scripts applied to PostgreSQL by `scripts/migrate.ts`.

## Current Migrations

| File | Description |
|---|---|
| `001_create_scenarios.sql` | Creates the `scenarios` table with validation constraints and the `scenarios_created_at_idx` descending index. |

## Schema Summary (`001_create_scenarios.sql`)

- Primary key: `id uuid PRIMARY KEY`
- Input columns: `scenario_name`, `users`, `storage_gb`, `data_transfer_gb`, `os_control_required`, `campus_data_required`, `traffic_curve` (JSONB 24-element array), `hosting_preference` (`'managed'` | `'subscription'`), `shared_organizations` (default `false`).
- Result columns: `recommended_service_model` (`'IaaS'` | `'PaaS'` | `'SaaS'`), `recommended_deployment_model` (`'Public'` | `'Private'` | `'Hybrid'` | `'Community'`), `recommendation_reason`, `cost_breakdown` (JSONB), `elasticity_results` (JSONB).
- Timestamps: `created_at timestamptz`, `updated_at timestamptz` (both default `now()`).
- Index: `scenarios_created_at_idx` on `scenarios (created_at DESC)`.

## How Migrations Run

```powershell
npm run db:migrate
```

`scripts/migrate.ts`:
1. Uses `DATABASE_URL_UNPOOLED` when set, otherwise falls back to `DATABASE_URL`.
2. Runs inside a transaction protected by PostgreSQL advisory lock `74209136`.
3. Ensures the `schema_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())` tracking table exists.
4. Reads all `.sql` files in `migrations/` sorted lexicographically and skips already-applied filenames.
5. Rolls back the transaction if any migration fails.

## Conventions

- Never edit an already-applied migration file. Add a new numbered file (e.g., `002_<description>.sql`) instead.
- See [`docs/data-model-and-schema.md`](../docs/data-model-and-schema.md) for full column constraints and JSONB shapes.
