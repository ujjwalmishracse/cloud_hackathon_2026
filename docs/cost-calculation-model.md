# Cost Calculation Model

All cost calculations are implemented in `calculate(w: Workload)` inside [`src/lib/workload.ts`](../src/lib/workload.ts), using rates from [`src/config/cloudConfig.ts`](../src/config/cloudConfig.ts). All figures are simulated INR monthly estimates.

## Sizing Function (`instances`)

For any traffic level $t$ (req/s) and instance nominal capacity $C$ (req/s):

$$\text{instances}(t, C) = \max\!\left(\text{minInstances},\ \left\lceil \frac{t}{C \times \text{utilization}} \right\rceil\right)$$

With `minInstances = 1` and `utilization = 0.7`, even `0 req/s` traffic provisions `1` instance.

## IaaS VM Tier Selection

CloudWise picks the single VM tier with the lowest **peak hourly compute cost** across `cloudConfig.iaas`:

| Tier | Hourly Rate (INR) | Nominal Capacity (req/s) | Effective Capacity @ 70% (req/s) |
|---|---|---|---|
| `Small` | ₹4 | 100 | 70 |
| `Medium` | ₹8 | 200 | 140 |
| `Large` | ₹16 | 400 | 280 |

Selection uses strict less-than (`<`) inside `Array.prototype.reduce()`, so **ties favor the smaller tier** listed earlier in the array.

## Shared Add-On Costs

Every option includes the exact same storage and data-transfer charges:

- `storage = storageGb × 2` (₹2 per GB-month)
- `transfer = dataTransferGb × 5` (₹5 per GB)
- `total = compute + storage + transfer`

## Monthly Compute Formulas (All 5 Options)

| Option Name | Formula |
|---|---|
| `On-demand IaaS` | $\left(\sum_{h=0}^{23} \text{instances}(t_h, C_{\text{vm}})\right) \times r_{\text{vm}} \times 30$ |
| `Reserved IaaS` | $\text{instances}(\text{peak}, C_{\text{vm}}) \times r_{\text{vm}} \times 720 \times (1 - 0.4)$ |
| `PaaS` | $\left(\sum_{h=0}^{23} \text{instances}(t_h, 150)\right) \times 6 \times 30$ |
| `SaaS` | $\text{users} \times 150$ |
| `On-premise` | $\text{instances}(\text{peak}, 400) \times \left(\frac{240000}{36} + 3000\right)$ |

## Worked Example (`College ERP`, 800 users, 20 GB storage, 10 GB transfer)

- Peak traffic: `210 req/s` (at `10:00`).
- VM tier comparison at peak:
  - `Small`: `ceil(210 / 70) = 3` instances × ₹4 = **₹12/hr** (selected)
  - `Medium`: `ceil(210 / 140) = 2` instances × ₹8 = ₹16/hr
  - `Large`: `ceil(210 / 280) = 1` instance × ₹16 = ₹16/hr
- Shared costs: storage `20 × ₹2 = ₹40`, transfer `10 × ₹5 = ₹50` (`₹90` total add-ons).
- `Small` daily instance-hours sum across the 24-hour curve: `42`.
- `PaaS` daily instance-hours sum across the 24-hour curve: `33`.

| Option | Compute (INR) | Storage (INR) | Transfer (INR) | Total (INR) |
|---|---:|---:|---:|---:|
| On-demand IaaS | ₹5,040 | ₹40 | ₹50 | ₹5,130 |
| Reserved IaaS | ₹5,184 | ₹40 | ₹50 | ₹5,274 |
| PaaS | ₹5,940 | ₹40 | ₹50 | ₹6,030 |
| SaaS | ₹120,000 | ₹40 | ₹50 | ₹120,090 |
| On-premise | ₹9,667 (₹9,666.67) | ₹40 | ₹50 | ₹9,757 (₹9,756.67) |

> UI display uses `Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 })`, rounding fractional values like `On-premise` to the nearest whole rupee in tables while keeping the full floating-point value in the API and database.
