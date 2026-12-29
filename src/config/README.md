# Configuration (`src/config`)

This directory holds the single source of truth for CloudWise pricing parameters, scaling assumptions, and built-in workload traffic profiles.

## Files

| File | Export | Purpose |
|---|---|---|
| `cloudConfig.ts` | `cloudConfig` | Simulated ABES Cloud rate card and elasticity settings (`as const`). |
| `cloudConfig.ts` | `templates` | Four built-in 24-hour request-per-second traffic curves (`Record<string, number[]>`). |

## `cloudConfig` Parameters

All currency values are simulated INR estimates; no real cloud resources are provisioned.

| Key | Value | Meaning |
|---|---|---|
| `utilization` | `0.7` | Target utilization factor (70%) applied to per-instance capacity when sizing. |
| `minInstances` | `1` | Minimum active/desired instance count for any hour. |
| `scaleUpDelayHours` | `1` | Delay (in hours) before requested instance changes take effect. |
| `daysPerMonth` | `30` | Multiplier converting daily compute totals to monthly cost. |
| `hoursPerMonth` | `720` | Monthly billing window (`30 × 24`) used for Reserved IaaS. |
| `iaas` | Small / Medium / Large | VM tiers: `₹4/hr @ 100 req/s`, `₹8/hr @ 200 req/s`, `₹16/hr @ 400 req/s`. |
| `reservedDiscount` | `0.4` | 40% discount applied to Reserved IaaS compute cost. |
| `paas` | `₹6/hr @ 150 req/s` | Managed platform instance rate and nominal capacity. |
| `saasPerUser` | `150` | Monthly subscription rate in INR per user. |
| `onPrem` | `₹240,000 / 36 mo + ₹3,000` | Per-server purchase price amortized over 36 months plus monthly upkeep (`400 req/s` capacity). |
| `storagePerGb` | `2` | Monthly storage cost per GB (INR). |
| `transferPerGb` | `5` | Monthly data transfer cost per GB (INR). |

## Built-in Traffic Templates

Each template contains exactly 24 non-negative values representing hours `00:00` through `23:00` in requests per second:

- `College ERP`
- `Food Delivery`
- `E-commerce`
- `Normal Office Workload`

See [`docs/traffic-templates.md`](../../docs/traffic-templates.md) for the complete hourly breakdown and summary statistics.

## Consumers

- `src/lib/workload.ts` imports `cloudConfig` for recommendation thresholds, cost calculations, and elasticity simulation.
- `src/app/estimate/page.tsx` imports `templates` to populate the workload template selector.
- `src/app/how-we-decide/page.tsx` imports `cloudConfig` to render live parameter values on the methodology page.
- `tests/workload.test.ts` imports both `cloudConfig` and `templates` to validate formulas and template lengths.
