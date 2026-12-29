# UI Components (`src/components`)

This directory houses the reusable React components that compose the CloudWise interface.

## Component Inventory

| File | Client/Server | Exports | Responsibility |
|---|---|---|---|
| `Shell.tsx` | Client | `Shell` | Persistent sidebar navigation, brand header, top breadcrumb bar, and live `/health` database status indicator. |
| `Charts.tsx` | Client | `TrafficChart`, `ResultCharts` | Recharts visualizations for 24-hour traffic input and post-calculation analysis. |
| `ScenarioList.tsx` | Client | `money`, `useScenarios`, `ScenarioTable` | INR currency formatter, scenario fetching hook, and saved scenarios table with delete confirmation. |
| `ScenarioDetail.tsx` | Client | `ScenarioDetail` | Full scenario view: recommendation card, key metrics, 5-option cost table, elasticity summary, share link copy, and `ResultCharts`. |
| `CloudIllustration.tsx` | Server-compatible | `CloudIllustration` | Inline decorative isometric cloud SVG used in the Dashboard hero banner (`aria-hidden="true"`). |
| `Icon.tsx` | Server-compatible | `Icon` | Inline SVG icon set supporting 12 named icons (`cloud`, `grid`, `plus`, `layers`, `compare`, `book`, `arrow`, `activity`, `database`, `trash`, `link`, `sliders`). |

## Details

### `Charts.tsx`
- `TrafficChart({ values })`: Area chart of hourly `req/s` used live on `/estimate`.
- `ResultCharts({ result })`: 2×2 responsive grid containing:
  1. **Traffic and capacity** (`LineChart`)
  2. **Instance scaling** (`LineChart`, `stepAfter` for active instances vs fixed peak)
  3. **Unused capacity** (`BarChart`)
  4. **Monthly cost comparison** (horizontal `BarChart` in INR)

### `ScenarioList.tsx`
- `money(n)`: Formats numbers via `Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 })`.
- `useScenarios()`: Fetches `GET /api/scenarios` with `cache: "no-store"` and exposes `{ items, loading, error, refresh }`.
- `ScenarioTable`: Renders loading, error (with Retry button), empty state, or table rows with delete action (`window.confirm` → `DELETE /api/scenarios/[id]`).

### `Shell.tsx`
- Queries `GET /health` with `cache: "no-store"` once on mount to display `"Checking database"`, `"Database connected"`, or `"Database unavailable"`.
- Maps unknown sub-paths (such as `/results/[id]` and `/scenario/[id]`) to the breadcrumb label `"Scenario details"`.
