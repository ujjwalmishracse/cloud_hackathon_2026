# Application Routes (`src/app`)

This directory contains all Next.js App Router pages, the root layout, global stylesheet, and server route handlers for CloudWise.

## Page Routes

| Route | File | Rendering | Description |
|---|---|---|---|
| `/` | `page.tsx` | Client Component | Dashboard with hero banner, summary metrics, and up to 5 recent saved scenarios. |
| `/estimate` | `estimate/page.tsx` | Client Component | Interactive workload input form, template selector, live traffic chart, and save action. |
| `/scenarios` | `scenarios/page.tsx` | Client Component | Full table of saved PostgreSQL scenarios with open and delete actions. |
| `/compare` | `compare/page.tsx` | Client Component | Side-by-side comparison table for any two distinct saved scenarios. |
| `/how-we-decide` | `how-we-decide/page.tsx` | Server Component | Methodology page documenting service models, deployment rules, pricing, and elasticity. |
| `/results/[id]` | `results/[id]/page.tsx` | Async Server Component | Post-submission results wrapper rendering `<ScenarioDetail id={id} />`. |
| `/scenario/[id]` | `scenario/[id]/page.tsx` | Async Server Component | Shareable scenario URL wrapper rendering `<ScenarioDetail id={id} />`. |

## Non-Page Files

| File | Purpose |
|---|---|
| `layout.tsx` | Root HTML shell, page metadata (`CloudWise | Cloud Cost Advisor`), global CSS import, and `<Shell>` wrapper. |
| `globals.css` | Tailwind CSS import (`@import "tailwindcss";`), design tokens, layout rules, component styles, and responsive breakpoints (`1000px`, `720px`). |
| `health/route.ts` | Root-level `GET /health` endpoint re-exporting `health` from `@/lib/health`. |
| `api/` | REST API route handlers (see [`src/app/api/README.md`](./api/README.md)). |

## Navigation Flow

1. Users start on `/` or navigate via the persistent sidebar defined in `src/components/Shell.tsx`.
2. Submitting the form on `/estimate` calls `POST /api/estimate` and redirects to `/results/[id]`.
3. Clicking a scenario name in `/` or `/scenarios` opens `/scenario/[id]`.
4. `/results/[id]` and `/scenario/[id]` render the exact same `ScenarioDetail` component; the Share button always builds a `/scenario/[id]` URL.
