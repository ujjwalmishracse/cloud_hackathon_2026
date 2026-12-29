# Frontend Routes and UI

CloudWise uses a custom light-mode design system defined in [`src/app/globals.css`](../src/app/globals.css) alongside Tailwind CSS v4 utilities.

## Routes and Pages

| URL | Source File | Purpose |
|---|---|---|
| `/` | `src/app/page.tsx` | Dashboard hero (`CloudIllustration`), 3 summary KPIs (saved count, distinct service models used, highest peak req/s), and top 5 recent scenarios. |
| `/estimate` | `src/app/estimate/page.tsx` | Form for workload metadata, checkboxes, hosting preference, template selector, live `TrafficChart`, and 24 numeric hour inputs. |
| `/scenarios` | `src/app/scenarios/page.tsx` | Complete list of saved scenarios with link to `/scenario/[id]` and delete confirmation. |
| `/compare` | `src/app/compare/page.tsx` | Dropdown selectors and side-by-side table comparing users, service model, deployment, peak req/s, SLA breach hours, scaling savings, and all 5 total costs. |
| `/how-we-decide` | `src/app/how-we-decide/page.tsx` | Static/server-rendered methodology page displaying active rates from `cloudConfig`. |
| `/results/[id]` | `src/app/results/[id]/page.tsx` | Destination immediately after saving an estimate; renders `ScenarioDetail`. |
| `/scenario/[id]` | `src/app/scenario/[id]/page.tsx` | Shareable URL destination; renders the same `ScenarioDetail` component. |

## Navigation Shell (`src/components/Shell.tsx`)

- Fixed-height sticky left sidebar (`238px` wide on desktop) with 5 primary links:
  - `Dashboard` (`/`)
  - `New estimate` (`/estimate`)
  - `Saved scenarios` (`/scenarios`)
  - `Compare` (`/compare`)
  - `How we decide` (`/how-we-decide`)
- Top bar showing breadcrumb (`Workspace / <page>`) and live database status badge hydrated from `GET /health`.

## Design Tokens (`src/app/globals.css`)

```css
:root {
  --bg: #f6f8fc;
  --surface: #fff;
  --ink: #172033;
  --muted: #667085;
  --line: #e3e8f1;
  --blue: #356ae6;
  --blue-dark: #2454c9;
  --soft: #edf3ff;
}
```

Typography uses `Inter, "Segoe UI", Arial, sans-serif` with base `14px` and responsive `clamp()` sizing on headings.

## Responsive Breakpoints

- **`max-width: 1000px`**: Sidebar narrows to `190px`, metric padding tightens, and the 2×2 `.chart-grid` collapses to a single column.
- **`max-width: 720px`**: Sidebar switches to a compact top header with horizontally scrollable navigation tabs; hero illustration hides; metrics and forms stack to 1 column; the 24-hour input grid shifts from 6 columns to 3 columns.

## Charts (`src/components/Charts.tsx`)

All charts use Recharts `ResponsiveContainer` inside a `260px`-tall `.chart` wrapper:
- `TrafficChart`: Smooth `AreaChart` (`#356ae6` with gradient fill).
- **Traffic and capacity**: Dual `LineChart` (`#356ae6` vs `#15966b`).
- **Instance scaling**: `LineChart` (`stepAfter` `#356ae6` vs `#d99a31`).
- **Unused capacity**: `BarChart` (`#83a6f5`).
- **Monthly cost comparison**: Horizontal `BarChart` (`layout="vertical"`, `#356ae6`).
