# Scaling Delay Analysis

Comparison of **zero-delay desired capacity** (`On-demand IaaS`) versus **one-hour delayed active capacity** (`elasticity`) across CloudWise's built-in traffic profiles.

## Headroom & Breach Analysis

Under the 1-hour delay model, an hour breaches SLA only when incoming traffic exceeds `active × 100 req/s` (nominal physical capacity from the previous hour's `desired` count).

| Profile | Ideal Hrs/day | Delayed Hrs/day | Breach Hrs | Tightest Hour | Traffic / Cap | Peak Physical Util (%) | Largest 1-Hr Jump |
|---|---:|---:|---:|---|---|---:|---|
| `College ERP` | 42 | 42 | 0 | `09:00` | `190 / 200` | **95.0%** | `+65 req/s` (`08:00`) |
| `Food Delivery` | 37 | 37 | 0 | `17:00` | `95 / 100` | **95.0%** | `+80 req/s` (`12:00`) |
| `E-commerce` | 45 | 45 | 0 | `08:00` | `75 / 100` | 75.0% | `+30 req/s` (`08:00`) |
| `Normal Office Workload` | 33 | 33 | 0 | `08:00` | `80 / 100` | 80.0% | `+50 req/s` (`08:00`) |
| `Campus portal` | 32 | 32 | 0 | `08:00` | `80 / 100` | 80.0% | `+40 req/s` (`08:00`) |

## Why All Built-In Templates Show Zero Breaches

Every built-in profile starts at low midnight demand (`3–25 req/s`, requiring `1` VM = `100 req/s` physical capacity) and ramps gradually enough that:
1. Traffic crosses the `70%` scaling trigger (`70 req/s` / `140 req/s`) before exceeding `100%` physical capacity (`100 req/s` / `200 req/s`).
2. Because all five curves return to `desired = 1` at `23:00` (matching the initial `active = 1` at `00:00`), `idealHrs === delayedHrs` and `On-demand IaaS compute === elasticity.dynamicCost` for all five profiles.

## When Breaches Occur

A breach happens whenever traffic jumps across a full `100 req/s` boundary inside a single hour—for example, the unit-test spike curve (`[10, 500, 10, ...]`), which jumps `+490 req/s` at `01:00` while only `1` VM (`100 req/s`) is active, causing a `400 req/s` shortage.
