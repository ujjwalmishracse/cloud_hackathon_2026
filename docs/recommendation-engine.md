# Recommendation Engine

The `recommend(w: Workload)` function in [`src/lib/workload.ts`](../src/lib/workload.ts) deterministically selects a **service model** and a **deployment model**, returning `{ service, deployment, reason }`.

## Service Model Decision Rules

Evaluated in strict precedence order:

```ts
const service = w.osControlRequired
  ? "IaaS"
  : w.hostingPreference === "subscription"
    ? "SaaS"
    : "PaaS";
```

| Priority | Condition | Selected Service | Generated Reason Sentence |
|---|---|---|---|
| 1 | `osControlRequired === true` | `IaaS` | `"OS control requires managing virtual machines."` |
| 2 | `osControlRequired === false` AND `hostingPreference === "subscription"` | `SaaS` | `"A subscription provides a managed application with minimal infrastructure work."` |
| 3 | Otherwise (`hostingPreference === "managed"`) | `PaaS` | `"Managed hosting reduces operating system maintenance."` |

> Notice: `osControlRequired: true` always overrides `hostingPreference: "subscription"`.

## Deployment Model Decision Rules

Evaluated against the single-server on-premise effective capacity threshold:

$$\text{Threshold} = \text{onPrem.capacity} \times \text{utilization} = 400 \times 0.7 = 280\text{ req/s}$$

```ts
const deployment = w.campusDataRequired
  ? (Math.max(...w.trafficCurve) > c.onPrem.capacity * c.utilization ? "Hybrid" : "Private")
  : w.sharedOrganizations ? "Community" : "Public";
```

| Priority | Condition | Selected Deployment | Generated Reason Sentence |
|---|---|---|---|
| 1 | `campusDataRequired === true` AND `peak > 280 req/s` | `Hybrid` | `"Keep sensitive data on campus and use public capacity for peak workloads."` |
| 2 | `campusDataRequired === true` AND `peak <= 280 req/s` | `Private` | `"Campus data stays on dedicated infrastructure."` |
| 3 | `campusDataRequired === false` AND `sharedOrganizations === true` | `Community` | `"Participating organizations can share infrastructure and governance."` |
| 4 | Otherwise | `Public` | `"Without a campus restriction, shared public infrastructure is suitable."` |

> Notice: `campusDataRequired: true` always takes precedence over `sharedOrganizations: true`. A peak of exactly `280 req/s` selects `Private` because the comparison is strictly greater than (`>`).

## Output Format

The returned `reason` string concatenates the service reason and deployment reason with a single space:

```text
"<serviceReason> <deploymentReason>"
```

On `/results/[id]` and `/scenario/[id]`, `ScenarioDetail.tsx` displays this reason alongside additional trade-off notes for the chosen service and deployment model.
