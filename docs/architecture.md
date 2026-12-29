# Architecture

CloudWise is a single-repository full-stack Next.js App Router application backed by PostgreSQL (Neon). Visual diagrams are stored at the repository root in [`architecture.png`](../architecture.png) and [`architecture.svg`](../architecture.svg).

## High-Level Data Flow

```text
Browser (React Client Components)
  │
  ├── Page navigation (/, /estimate, /scenarios, /compare, /how-we-decide,
  │                    /results/[id], /scenario/[id])
  │
  └── fetch() JSON requests
        │
        ▼
Next.js App Router Route Handlers (Node.js runtime)
  ├── POST /api/estimate ──────┐
  ├── POST /api/scenarios ─────┼──► src/lib/api.ts (createScenarioResponse)
  │                            │      ├── Zod validation (src/lib/workload.ts)
  │                            │      └── saveScenario() (src/lib/scenarios.ts)
  │                            │            ├── calculate() + recommend()
  │                            │            └── INSERT via src/lib/db.ts (pg.Pool)
  ├── GET  /api/scenarios ─────┼──► listScenarios() ──► SELECT ... ORDER BY created_at DESC
  ├── GET  /api/scenarios/[id] ┼──► idSchema + getScenario()
  ├── DEL  /api/scenarios/[id] ┼──► idSchema + deleteScenario()
  ├── GET  /api/health ────────┼──► src/lib/health.ts (SELECT 1 + commit hash)
  └── GET  /health ────────────┘
        │
        ▼
Neon PostgreSQL
  └── scenarios table (indexed by created_at DESC)
```

## Architectural Layers

1. **Configuration (`src/config/cloudConfig.ts`)**
   - Centralizes all simulated pricing constants, scaling thresholds, and 24-hour traffic templates.
   - Imported directly by both client UI (`/estimate`), server pages (`/how-we-decide`), calculation logic (`workload.ts`), and unit tests.

2. **Domain Engine (`src/lib/workload.ts`)**
   - Pure, deterministic TypeScript with no database or network dependencies.
   - Shared between client-side form validation (`/estimate`) and server-side persistence (`scenarios.ts`).

3. **Data Access (`src/lib/db.ts`, `src/lib/scenarios.ts`)**
   - Server-only PostgreSQL access using `pg.Pool` cached on `globalThis.cloudwisePool` to reuse connections across Next.js hot reloads and warm serverless invocations.
   - Maps database rows from snake_case columns into camelCase `Scenario` objects.

4. **HTTP Layer (`src/app/api/**/route.ts`, `src/app/health/route.ts`, `src/lib/api.ts`, `src/lib/health.ts`)**
   - Every route runs on the Node.js runtime (`export const runtime = "nodejs"`).
   - Read and health routes specify `export const dynamic = "force-dynamic"` to prevent static caching.

5. **Presentation Layer (`src/app/**/page.tsx`, `src/components/*.tsx`, `src/app/globals.css`)**
   - Persistent `Shell` wraps all pages with sidebar navigation and a live database status pill powered by `/health`.
   - Recharts renders interactive SVG charts inside responsive containers.

## Design Characteristics

- **Deterministic Calculations**: Identical `Workload` inputs always produce identical recommendations, costs, and elasticity metrics because `calculate()` is side-effect free.
- **Snapshot Persistence**: Calculated `recommendation`, `cost_breakdown`, and `elasticity_results` are saved as columns/JSONB alongside the inputs, so viewing an existing scenario reflects the parameters active when it was created.
- **Single-Table Schema**: No foreign keys or joins are required; reads and writes operate directly on `scenarios`.
