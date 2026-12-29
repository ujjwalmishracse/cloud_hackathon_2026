# Tests (`tests`)

This directory contains CloudWise's automated unit tests executed using Node's built-in test runner (`node:test`) through `tsx`.

## Files

| File | Command | Purpose |
|---|---|---|
| `workload.test.ts` | `npm test` | Verifies templates, Zod validation, recommendation rules, cost calculations, and 1-hour elasticity delay behavior. |

## Test Cases in `workload.test.ts`

1. **`templates and input validation`**
   - Confirms every built-in template in `cloudConfig.ts` has exactly 24 entries.
   - Verifies valid payloads pass `workloadSchema`.
   - Rejects empty names, negative/fractional users, negative storage or transfer, traffic arrays of length 23 or 25, negative traffic values, and empty objects.
2. **`recommendation rules`**
   - Checks `IaaS`, `PaaS`, and `SaaS` selection rules.
   - Checks `Private`, `Hybrid`, `Community`, and `Public` deployment rules.
3. **`cost components and rate card`**
   - Verifies all 5 cost options are returned.
   - Asserts exact compute formulas for On-demand IaaS, Reserved IaaS, PaaS, SaaS, and On-premise.
   - Verifies `total === compute + storage + transfer`.
   - Checks zero-storage/zero-transfer/zero-traffic edge cases and `instances(0, 100) === 1`.
   - Confirms extreme traffic (`10000 req/s`) produces higher compute cost than baseline.
4. **`one-hour delay exposes breaches and records dynamic capacity`**
   - Uses a spike at hour `1` (`500 req/s` vs baseline `10 req/s`).
   - Asserts `active` stays `1` during hours `0` and `1`, hour `1` appears in `breachHours`, hour `2` reflects hour `1`'s `desired`, and hour `3` scales back down to `1`.
   - Checks `saved === fixedCost - dynamicCost` and `0 <= wastePercent <= 100`.

## Running Tests

```powershell
# Unit tests (no database or server required)
npm test

# Live API integration test (requires build + configured database)
npm run build
npm run test:api
```

See [`docs/testing-guide.md`](../docs/testing-guide.md) for the complete testing and verification workflow.
