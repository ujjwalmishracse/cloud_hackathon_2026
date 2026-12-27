# CloudWise Architecture

CloudWise is a Next.js application that estimates cloud costs, recommends cloud models, simulates scaling, and saves scenarios in Neon PostgreSQL.

## System diagram

```mermaid
flowchart LR
    User["User"]
    subgraph Vercel["Vercel · Next.js application"]
        UI["React pages<br/>Dashboard, Estimate, Results,<br/>Scenarios, Compare"]
        API["Next.js REST routes<br/>/api/estimate · /api/scenarios"]
        Health["Health routes<br/>/health · /api/health"]
        Engine["Validation and calculation engine<br/>Zod · recommendations · costs · elasticity"]
        Config["ABES Cloud rate card<br/>src/config/cloudConfig.ts"]
        Store["Scenario repository<br/>src/lib/scenarios.ts"]
        DBClient["PostgreSQL connection pool<br/>src/lib/db.ts"]
    end
    Neon[("Neon PostgreSQL<br/>scenarios · schema_migrations")]
    Migration["Migration script<br/>scripts/migrate.ts"]

    User --> UI
    UI -->|"HTTP requests"| API
    UI -->|"Status check"| Health
    API -->|"Validate and calculate estimates"| Engine
    Config --> Engine
    API -->|"Save, list, retrieve, delete"| Store
    Store --> DBClient
    Health -->|"SELECT 1"| DBClient
    DBClient -->|"DATABASE_URL · TLS"| Neon
    Migration -->|"Apply SQL migrations"| Neon
```

## Request flow

1. The user enters a workload and a 24-hour traffic curve on the estimate page.
2. The browser sends the workload to `POST /api/estimate`.
3. The server validates the input and calculates recommendations, monthly costs, and elasticity results using the centralized rate card.
4. The scenario repository saves the results in Neon through the server-side PostgreSQL connection pool.
5. The API returns the saved scenario ID. Results and shareable scenario pages retrieve the record through `GET /api/scenarios/[id]`.
6. The comparison page loads saved scenarios from the API. Deleting a scenario calls `DELETE /api/scenarios/[id]`.

## Components

| Component | Location | Responsibility |
|---|---|---|
| Pages and APIs | `src/app/` | Render pages and handle HTTP requests |
| UI components | `src/components/` | Forms, charts, navigation and scenario views |
| Rate card | `src/config/cloudConfig.ts` | Centralized simulated prices and system parameters |
| Calculation engine | `src/lib/workload.ts` | Validate workloads and calculate recommendations, costs and scaling |
| Database access | `src/lib/db.ts`, `src/lib/scenarios.ts` | Connect to PostgreSQL and perform parameterized queries |
| Migrations | `migrations/`, `scripts/migrate.ts` | Create and track database schema changes |

## Deployment and security

Vercel hosts the Next.js application. Neon stores scenarios in PostgreSQL. The database connection string is configured as the server-side `DATABASE_URL` environment variable and is never sent to the browser. The health endpoint checks database connectivity with a SQL query.

Scenario links expose saved results to anyone with the link. The current API also permits deletion by scenario ID, so add authentication and authorization before storing private data.
