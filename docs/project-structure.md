# Project Structure

This document describes the layout of the CloudWise repository and separates tracked source files from local/generated artifacts.

## Repository Tree (Tracked Files)

```text
cloud_hackathon_2026/
├── .env.example                 # Template for local environment variables
├── .gitignore                   # Git ignore rules for secrets and build artifacts
├── .vercelignore                # Exclusion rules for Vercel deployments
├── README.md                    # Primary project overview and quickstart
├── architecture.png             # Exported architecture diagram image
├── architecture.svg             # Source vector architecture diagram
├── eslint.config.mjs            # ESLint 9 flat config for Next.js + TypeScript
├── next.config.ts               # Next.js configuration (poweredByHeader: false)
├── package.json                 # Project metadata, scripts, and dependencies
├── package-lock.json            # Locked npm dependency tree
├── postcss.config.mjs           # PostCSS plugin config (@tailwindcss/postcss)
├── tsconfig.json                # TypeScript compiler configuration
├── vercel.json                  # Vercel framework/build/output configuration
├── docs/                        # Developer and operator documentation
├── migrations/
│   ├── README.md
│   └── 001_create_scenarios.sql # Initial PostgreSQL table and index migration
├── scripts/
│   ├── README.md
│   ├── check-db.ts              # Database connectivity check
│   ├── env.ts                   # dotenv loader (.env.local -> .env)
│   ├── migrate.ts               # Transactional SQL migration runner
│   └── test-api.ts              # End-to-end live API verification script
├── src/
│   ├── app/
│   │   ├── README.md
│   │   ├── globals.css          # Tailwind import, CSS variables, responsive layout
│   │   ├── layout.tsx           # Root HTML layout and <Shell> wrapper
│   │   ├── page.tsx             # Dashboard (/)
│   │   ├── api/
│   │   │   ├── README.md
│   │   │   ├── estimate/route.ts         # POST /api/estimate
│   │   │   ├── health/route.ts           # GET /api/health
│   │   │   └── scenarios/
│   │   │       ├── route.ts              # GET/POST /api/scenarios
│   │   │       └── [id]/route.ts         # GET/DELETE /api/scenarios/[id]
│   │   ├── compare/page.tsx     # Side-by-side comparison (/compare)
│   │   ├── estimate/page.tsx    # Workload form (/estimate)
│   │   ├── health/route.ts      # GET /health alias
│   │   ├── how-we-decide/page.tsx        # Methodology page (/how-we-decide)
│   │   ├── results/[id]/page.tsx         # Post-save results view
│   │   ├── scenario/[id]/page.tsx        # Shareable scenario view
│   │   └── scenarios/page.tsx   # Full saved scenarios list (/scenarios)
│   ├── components/
│   │   ├── README.md
│   │   ├── Charts.tsx           # TrafficChart and ResultCharts (Recharts)
│   │   ├── CloudIllustration.tsx # Hero decorative isometric SVG
│   │   ├── Icon.tsx             # 12 inline SVG UI icons
│   │   ├── ScenarioDetail.tsx   # Scenario metrics, breakdown, share, charts
│   │   ├── ScenarioList.tsx     # money(), useScenarios(), ScenarioTable
│   │   └── Shell.tsx            # Sidebar, topbar, live DB status badge
│   ├── config/
│   │   ├── README.md
│   │   └── cloudConfig.ts       # Rate card parameters and 4 traffic templates
│   └── lib/
│       ├── README.md
│       ├── api.ts               # Shared createScenarioResponse and databaseError
│       ├── db.ts                # Singleton pg.Pool helper
│       ├── health.ts            # Health payload and git SHA resolver
│       ├── scenarios.ts         # PostgreSQL CRUD functions and row mapper
│       └── workload.ts          # Zod schema, recommend(), calculate()
└── tests/
    ├── README.md
    └── workload.test.ts         # node:test unit tests for engine & validation
```

## Ignored Local / Generated Paths

Per `.gitignore`, the following are intentionally excluded from version control:

- `node_modules/` — Installed npm packages.
- `.next/`, `out/` — Next.js build and export output.
- `.env`, `.env.*` (except `.env.example`) — Local secrets and database URLs.
- `*.tsbuildinfo`, `next-env.d.ts` — Generated TypeScript metadata.
- `.vercel/`, `.neon` — Local platform CLI linkage files.
- `.codex/`, `.agents/`, `skills-lock.json` — Local assistant tooling metadata.
- `coverage/`, `*.log` — Test coverage and log outputs.
