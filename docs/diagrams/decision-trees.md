# Recommendation and VM Selection Decision Trees

Visual representation of the exact branching logic inside [`src/lib/workload.ts`](../../src/lib/workload.ts).

## Service Model (`recommend`)

```mermaid
flowchart TD
  Start["Workload Input"] --> OS{"osControlRequired == true?"}
  OS -- Yes --> IaaS["Service: IaaS<br/>(OS control requires VMs)"]
  OS -- No --> Pref{"hostingPreference == 'subscription'?"}
  Pref -- Yes --> SaaS["Service: SaaS<br/>(Managed subscription)"]
  Pref -- No --> PaaS["Service: PaaS<br/>(Default managed hosting)"]
```

## Deployment Model (`recommend`)

Single-server on-premise effective threshold: `400 × 0.7 = 280 req/s`.

```mermaid
flowchart TD
  Start["Workload Input"] --> Campus{"campusDataRequired == true?"}
  Campus -- Yes --> Peak{"max(trafficCurve) > 280 req/s?"}
  Peak -- Yes --> Hybrid["Deployment: Hybrid<br/>(Data on campus, burst to public)"]
  Peak -- No --> Private["Deployment: Private<br/>(Dedicated campus infrastructure)"]
  Campus -- No --> Shared{"sharedOrganizations == true?"}
  Shared -- Yes --> Community["Deployment: Community<br/>(Shared org governance)"]
  Shared -- No --> Public["Deployment: Public<br/>(Default shared public cloud)"]
```

## IaaS VM Tier Selection (`calculate`)

Evaluated across `cloudConfig.iaas` (`Small`, `Medium`, `Large`) at `peak = max(trafficCurve)` using strict less-than (`<`):

```mermaid
flowchart LR
  P["peak = max(trafficCurve)"] --> S["Small: ceil(peak / 70) × ₹4/hr"]
  P --> M["Medium: ceil(peak / 140) × ₹8/hr"]
  P --> L["Large: ceil(peak / 280) × ₹16/hr"]
  S --> C1{"Medium cost < Small cost?"}
  M --> C1
  C1 -- Yes --> B1["best = Medium"]
  C1 -- No --> B2["best = Small (ties keep smaller)"]
  B1 --> C2{"Large cost < best cost?"}
  B2 --> C2
  L --> C2
  C2 -- Yes --> WL["Selected: Large"]
  C2 -- No --> WB["Selected: best"]
```

See [`docs/benchmarks/vm-tier-breakpoints.md`](../benchmarks/vm-tier-breakpoints.md) for why `Small` wins or ties at all peak traffic values under the current linear rate card.
