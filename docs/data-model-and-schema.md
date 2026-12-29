# Data Model and Schema

This document describes the PostgreSQL tables, constraints, JSONB structures, and TypeScript mappings used by CloudWise.

## `scenarios` Table

Created by [`migrations/001_create_scenarios.sql`](../migrations/001_create_scenarios.sql):

| Column | PostgreSQL Type | Constraints / Default | TS Field (`Scenario`) |
|---|---|---|---|
| `id` | `uuid` | `PRIMARY KEY` | `id: string` |
| `scenario_name` | `text` | `NOT NULL CHECK (char_length(scenario_name) BETWEEN 1 AND 120)` | `scenarioName: string` |
| `users` | `integer` | `NOT NULL CHECK (users > 0)` | `users: number` |
| `storage_gb` | `numeric` | `NOT NULL CHECK (storage_gb >= 0)` | `storageGb: number` |
| `data_transfer_gb` | `numeric` | `NOT NULL CHECK (data_transfer_gb >= 0)` | `dataTransferGb: number` |
| `os_control_required` | `boolean` | `NOT NULL` | `osControlRequired: boolean` |
| `campus_data_required` | `boolean` | `NOT NULL` | `campusDataRequired: boolean` |
| `traffic_curve` | `jsonb` | `NOT NULL CHECK (jsonb_typeof(traffic_curve) = 'array' AND jsonb_array_length(traffic_curve) = 24)` | `trafficCurve: number[]` |
| `hosting_preference` | `text` | `NOT NULL CHECK (hosting_preference IN ('managed', 'subscription'))` | `hostingPreference: "managed" \| "subscription"` |
| `shared_organizations` | `boolean` | `NOT NULL DEFAULT false` | `sharedOrganizations: boolean` |
| `recommended_service_model` | `text` | `NOT NULL CHECK (recommended_service_model IN ('IaaS', 'PaaS', 'SaaS'))` | `recommendation.service` |
| `recommended_deployment_model` | `text` | `NOT NULL CHECK (recommended_deployment_model IN ('Public', 'Private', 'Hybrid', 'Community'))` | `recommendation.deployment` |
| `recommendation_reason` | `text` | `NOT NULL` | `recommendation.reason` |
| `cost_breakdown` | `jsonb` | `NOT NULL` | `costs` |
| `elasticity_results` | `jsonb` | `NOT NULL` | `elasticity` |
| `created_at` | `timestamptz` | `NOT NULL DEFAULT now()` | `createdAt: string` (ISO-8601) |
| `updated_at` | `timestamptz` | `NOT NULL DEFAULT now()` | `updatedAt: string` (ISO-8601) |

### Index

```sql
CREATE INDEX scenarios_created_at_idx ON scenarios (created_at DESC);
```

Supports `SELECT * FROM scenarios ORDER BY created_at DESC` in `listScenarios()`.

## `schema_migrations` Table

Created automatically by `scripts/migrate.ts`:

```sql
CREATE TABLE IF NOT EXISTS schema_migrations (
  name text PRIMARY KEY,
  applied_at timestamptz NOT NULL DEFAULT now()
);
```

Records the filename of every applied `.sql` migration (for example, `001_create_scenarios.sql`).

## JSONB Shapes

### `cost_breakdown`
Array of 5 objects in fixed order (`On-demand IaaS`, `Reserved IaaS`, `PaaS`, `SaaS`, `On-premise`):

```json
{
  "name": "On-demand IaaS",
  "compute": 5040,
  "storage": 40,
  "transfer": 50,
  "total": 5130
}
```

### `elasticity_results`

```json
{
  "hours": [
    {
      "hour": 0,
      "traffic": 8,
      "desired": 1,
      "active": 1,
      "capacity": 100,
      "fixed": 3,
      "shortage": 0,
      "unused": 92
    }
  ],
  "peak": 210,
  "peakInstances": 3,
  "vmTier": "Small",
  "dynamicInstanceHours": 42,
  "fixedInstanceHours": 72,
  "wastePercent": 41.2,
  "dynamicCost": 5040,
  "fixedCost": 8640,
  "saved": 3600,
  "breachHours": []
}
```

*(Note: illustrative values; exact numbers depend on the submitted traffic curve.)*

## Row Mapping (`fromRow`)

In `src/lib/scenarios.ts`, PostgreSQL `numeric` values (returned by `pg` as strings) are coerced via `Number(...)`, booleans via `Boolean(...)`, strings via `String(...)`, and timestamps via `new Date(...).toISOString()`.
