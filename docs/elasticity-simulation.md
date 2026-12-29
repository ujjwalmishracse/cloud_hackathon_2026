# Elasticity Simulation

The elasticity model in `calculate(w: Workload)` ([`src/lib/workload.ts`](../src/lib/workload.ts)) simulates hourly auto-scaling using the selected IaaS VM tier (`vm`) and a **one-hour actuation delay**.

## Hour-by-Hour State Machine

```ts
let active = c.minInstances as number; // starts at 1 VM at hour 00:00
const hours = w.trafficCurve.map((traffic, hour) => {
  const desired = hourly[hour]; // instances(traffic, vm.capacity)
  const capacity = active * vm.capacity; // nominal physical capacity
  const row = {
    hour,
    traffic,
    desired,
    active,
    capacity,
    fixed: peakInstances,
    shortage: Math.max(0, traffic - capacity),
    unused: Math.max(0, capacity - traffic),
  };
  active = desired; // applies at the NEXT hour boundary
  return row;
});
```

### Important Behaviors

1. **Initial State**: Hour `0` (`00:00`) always begins with `active = 1` instance.
2. **One-Hour Delay (Both Directions)**: The `desired` count computed from hour $h$'s demand becomes the `active` count at hour $h + 1$. This models both a 1-hour scale-up lag and a 1-hour scale-down lag.
3. **Physical Capacity vs Target Utilization**:
   - `desired` sizes instances using **70%** target utilization (`capacity * 0.7`).
   - `capacity` (used for `shortage`, `unused`, and `breachHours`) uses **100% nominal capacity** (`active * vm.capacity`).
   - An SLA breach (`breachHours`) occurs only when `traffic > capacity` (`shortage > 0`).

## Summary Metrics

| Field | Formula | Meaning |
|---|---|---|
| `peak` | `Math.max(...w.trafficCurve)` | Highest hourly traffic (req/s). |
| `peakInstances` | `instances(peak, vm.capacity)` | Fixed instance count provisioned across all 24 hours. |
| `vmTier` | `vm.name` | Selected tier (`"Small"`, `"Medium"`, or `"Large"`). |
| `dynamicInstanceHours` | $\sum \text{active}_h$ | Daily instance-hours used by delayed dynamic scaling. |
| `fixedInstanceHours` | $\text{peakInstances} \times 24$ | Daily instance-hours used by fixed peak provisioning. |
| `wastePercent` | `totalCapacity ? sum(unused) / totalCapacity * 100 : 0` | Share of total provisioned req/s capacity left unused. |
| `dynamicCost` | `dynamicInstanceHours * vm.hourly * 30` | Simulated monthly cost of the delayed dynamic schedule. |
| `fixedCost` | `fixedInstanceHours * vm.hourly * 30` | Simulated monthly cost of fixed peak capacity. |
| `saved` | `fixedCost - dynamicCost` | Monthly savings from dynamic scaling vs fixed peak. |
| `breachHours` | `hours.filter(h => h.shortage > 0).map(h => h.hour)` | Zero-indexed hours (`0..23`) where traffic exceeded active capacity. |

> **Subtle Difference from `On-demand IaaS` Cost:** `On-demand IaaS` sums ideal `desired` instances (`hourly[hour]`), whereas `elasticity.dynamicCost` sums `active` instances (delayed by 1 hour). When traffic fluctuates significantly around hour `23:00` vs hour `00:00`, these two values can differ slightly.
