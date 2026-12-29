# VM Tier Selection Breakpoints

Analysis of `cloudConfig.iaas` tier selection in `calculate()` (`src/lib/workload.ts`).

## Rate Card Linearity

| Tier | Hourly Rate (INR) | Nominal Capacity | Effective Capacity (70%) | Cost per Nominal req/s |
|---|---:|---:|---:|---:|
| `Small` | ₹4 | 100 req/s | 70 req/s | **₹0.04 / req/s·hr** |
| `Medium` | ₹8 | 200 req/s | 140 req/s | **₹0.04 / req/s·hr** |
| `Large` | ₹16 | 400 req/s | 280 req/s | **₹0.04 / req/s·hr** |

Because each tier doubles both hourly price and capacity, a larger tier can **never** beat multiple `Small` instances on total hourly cost:

$$\left\lceil \frac{p}{70} \right\rceil \times 4 \le \left\lceil \frac{p}{140} \right\rceil \times 8 \le \left\lceil \frac{p}{280} \right\rceil \times 16$$

## Breakpoint Table (`0–600 req/s`)

| Peak Traffic (req/s) | Small (`₹4/hr`) | Medium (`₹8/hr`) | Large (`₹16/hr`) | Selected Tier | Winning Cost |
|---|---|---|---|---|---:|
| `0–70` | `1 × 4 = ₹4` | `1 × 8 = ₹8` | `1 × 16 = ₹16` | `Small` | ₹4/hr |
| `71–140` | `2 × 4 = ₹8` | `1 × 8 = ₹8` | `1 × 16 = ₹16` | `Small` (tie) | ₹8/hr |
| `141–210` | `3 × 4 = ₹12` | `2 × 8 = ₹16` | `1 × 16 = ₹16` | `Small` | ₹12/hr |
| `211–280` | `4 × 4 = ₹16` | `2 × 8 = ₹16` | `1 × 16 = ₹16` | `Small` (tie) | ₹16/hr |
| `281–350` | `5 × 4 = ₹20` | `3 × 8 = ₹24` | `2 × 16 = ₹32` | `Small` | ₹20/hr |
| `351–420` | `6 × 4 = ₹24` | `3 × 8 = ₹24` | `2 × 16 = ₹32` | `Small` (tie) | ₹24/hr |
| `421–490` | `7 × 4 = ₹28` | `4 × 8 = ₹32` | `2 × 16 = ₹32` | `Small` | ₹28/hr |
| `491–560` | `8 × 4 = ₹32` | `4 × 8 = ₹32` | `2 × 16 = ₹32` | `Small` (tie) | ₹32/hr |
| `561–600` | `9 × 4 = ₹36` | `5 × 8 = ₹40` | `3 × 16 = ₹48` | `Small` | ₹36/hr |

## Tie-Breaking Rule

`calculate()` uses strict less-than (`<`) in `reduce()`:

```ts
instances(peak, tier.capacity) * tier.hourly < instances(peak, best.capacity) * best.hourly
```

Because `Small` is listed first in `cloudConfig.iaas`, **`Small` is always selected** under the current rate card—even when `Medium` or `Large` matches its exact peak hourly price. `Medium` or `Large` would only be selected if their hourly rates were lowered below the linear `₹0.04/req/s·hr` ratio (volume discount).
