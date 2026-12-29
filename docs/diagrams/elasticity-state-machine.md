# Elasticity State Machine

Flow and worked timeline for the 24-hour delayed auto-scaling simulation in `calculate()` ([`src/lib/workload.ts`](../../src/lib/workload.ts)).

## Hourly Simulation Loop

```mermaid
flowchart TD
  Init["Initialize active = minInstances (1)<br/>hour = 0"] --> Eval["Read traffic = trafficCurve[hour]<br/>desired = instances(traffic, vm.capacity)<br/>capacity = active × vm.capacity"]
  Eval --> Calc["shortage = max(0, traffic - capacity)<br/>unused = max(0, capacity - traffic)"]
  Calc --> Breach{"shortage > 0?"}
  Breach -- Yes --> RecordBreach["Record hour in breachHours"]
  Breach -- No --> RecordRow["Append hourly row"]
  RecordBreach --> RecordRow
  RecordRow --> Advance["Apply next boundary:<br/>active = desired<br/>hour = hour + 1"]
  Advance --> More{"hour < 24?"}
  More -- Yes --> Eval
  More -- No --> Summary["Compute dynamicInstanceHours, fixedInstanceHours,<br/>wastePercent, dynamicCost, fixedCost, saved"]
```

## Worked Spike Timeline (from `tests/workload.test.ts`)

Input: `trafficCurve` = `[10, 500, 10, 10, ...]` (selected VM tier: `Small`, `100 req/s` nominal, `70 req/s` effective @ 70%).

```mermaid
sequenceDiagram
  participant H0 as 00:00 (10 req/s)
  participant H1 as 01:00 (500 req/s)
  participant H2 as 02:00 (10 req/s)
  participant H3 as 03:00 (10 req/s)

  Note over H0: active=1 (cap 100), desired=1<br/>shortage=0, unused=90
  H0->>H1: next active = 1
  Note over H1: active=1 (cap 100), desired=8<br/>BREACH: shortage=400, unused=0
  H1->>H2: next active = 8 (1-hour scale-up lag)
  Note over H2: active=8 (cap 800), desired=1<br/>shortage=0, unused=790
  H2->>H3: next active = 1 (1-hour scale-down lag)
  Note over H3: active=1 (cap 100), desired=1<br/>shortage=0, unused=90
```

## Aggregate Metrics for the Spike Curve

- `vmTier`: `"Small"` (`₹4/hr`, `100 req/s`)
- `peakInstances`: `8` (`fixedInstanceHours = 8 × 24 = 192`)
- `dynamicInstanceHours`: `31` (`23` hours at `1` VM + `1` hour at `8` VMs)
- `breachHours`: `[1]` (only `01:00`, shortage `400 req/s`)
- `saved`: `(192 - 31) × 4 × 30 = ₹19,320`
- `wastePercent`: `89.4%`
