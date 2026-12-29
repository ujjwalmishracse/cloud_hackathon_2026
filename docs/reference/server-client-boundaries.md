# Server and Client Module Boundaries

Reference mapping every TypeScript/TSX file in `src/` to its execution boundary (`"use client"`, Server Component, Node.js Route Handler, or universal shared module).

## Module Classification

| File | Directive / Boundary | Allowed Imports |
|---|---|---|
| `src/config/cloudConfig.ts` | Universal (shared) | Pure constants; safe anywhere |
| `src/lib/workload.ts` | Universal (shared) | `zod`, `cloudConfig` (no Node built-ins, no DB) |
| `src/lib/db.ts` | **Server only** | `pg` |
| `src/lib/scenarios.ts` | **Server only** | `node:crypto`, `./db`, `./workload` |
| `src/lib/api.ts` | **Server only** | `next/server`, `./workload`, `./scenarios` |
| `src/lib/health.ts` | **Server only** | `node:child_process`, `next/server`, `./db` |
| `src/components/Shell.tsx` | `"use client"` | `next/link`, `next/navigation`, `react`, `./Icon` |
| `src/components/Charts.tsx` | `"use client"` | `recharts`, `type Calculation` |
| `src/components/ScenarioList.tsx` | `"use client"` | `next/link`, `react`, `type Scenario`, `./Icon` |
| `src/components/ScenarioDetail.tsx` | `"use client"` | `next/link`, `react`, `type Scenario`, `./Icon`, `./ScenarioList`, `./Charts` |
| `src/components/Icon.tsx` | Universal (no directive) | `type SVGProps` |
| `src/components/CloudIllustration.tsx` | Universal (no directive) | None (pure JSX SVG) |
| `src/app/layout.tsx` | Server Component | `type Metadata`, `Shell`, `./globals.css` |
| `src/app/page.tsx` | `"use client"` | `next/link`, `Icon`, `CloudIllustration`, `ScenarioList` |
| `src/app/estimate/page.tsx` | `"use client"` | `next/navigation`, `react`, `templates`, `workloadSchema`, `TrafficChart`, `Icon` |
| `src/app/scenarios/page.tsx` | `"use client"` | `next/link`, `ScenarioList`, `Icon` |
| `src/app/compare/page.tsx` | `"use client"` | `react`, `ScenarioList` |
| `src/app/how-we-decide/page.tsx` | Server Component | `cloudConfig` |
| `src/app/results/[id]/page.tsx` | Async Server Component | `ScenarioDetail` |
| `src/app/scenario/[id]/page.tsx` | Async Server Component | `ScenarioDetail` |
| `src/app/api/**/route.ts`, `src/app/health/route.ts` | Node.js Route Handler | `src/lib/*`, `next/server` |

## Rule to Preserve Boundaries

- Never import `db.ts`, `scenarios.ts`, `api.ts`, or `health.ts` from any `"use client"` file.
- Use `import type { Scenario, Calculation }` (type-only imports) in Client Components so server code is never bundled into the browser.
