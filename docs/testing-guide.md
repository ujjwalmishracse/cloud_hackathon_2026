# Testing Guide

CloudWise uses two testing layers plus static analysis checks.

## Layer 1: Static Checks (No Database Required)

```powershell
npm run typecheck   # tsc --noEmit (strict mode)
npm run lint        # eslint . (Next.js core-web-vitals + TypeScript)
npm run build       # next build --webpack
```

Run these whenever checking code integrity, types, or bundle compilation.

## Layer 2: Unit Tests (`tests/workload.test.ts`)

```powershell
npm test
```

Runs `tsx --test tests/*.test.ts` using Node's built-in `node:test` and `node:assert/strict`. No running server or database is required.

Covered test cases:
1. **`templates and input validation`**: Template length checks (`24`), valid payload acceptance, and rejection of empty names, negative/fractional users, negative storage/transfer, wrong curve lengths (`23`/`25`), negative traffic, and `{}`.
2. **`recommendation rules`**: All 3 service models (`IaaS`, `PaaS`, `SaaS`) and all 4 deployment models (`Private`, `Hybrid`, `Community`, `Public`).
3. **`cost components and rate card`**: Exact compute formulas for all 5 options, `total === compute + storage + transfer`, zero-input edge cases, `instances(0, 100) === 1`, and high-traffic scaling (`10000 req/s`).
4. **`one-hour delay exposes breaches and records dynamic capacity`**: Confirms lag on both scale-up and scale-down, verifies breach detection at hour `1`, checks `saved === fixedCost - dynamicCost`, and checks `0 <= wastePercent <= 100`.

## Layer 3: Live End-to-End API Test (`scripts/test-api.ts`)

Requires a completed production build (`npm run build`) and a reachable, migrated PostgreSQL database configured in `.env.local` or process environment:

```powershell
npm run build
npm run test:api
```

What `scripts/test-api.ts` verifies automatically:
1. Allocates a free ephemeral loopback port on `127.0.0.1`.
2. Spawns `node_modules/next/dist/bin/next start` and polls `GET /health` (up to 80 × 500 ms = 40 s).
3. Asserts `GET /health` returns `200`, `database: "connected"`, and `problem: 2`.
4. Asserts `GET /api/health` returns `200`.
5. Asserts `POST /api/estimate` with `{}` returns `400`.
6. Creates a scenario via `POST /api/estimate` (`201`, UUID ID, 5-item `costBreakdown`).
7. Creates a scenario via `POST /api/scenarios` (`201`, UUID ID).
8. Lists scenarios via `GET /api/scenarios` and verifies the created ID is present.
9. Checks `GET /api/scenarios/[id]` (`200`), invalid ID `not-a-uuid` (`400`), and random missing UUID (`404`).
10. **Restarts the server** and re-fetches the created scenario (`200`) to prove persistence.
11. Fetches the SSR/HTML share page `GET /scenario/[id]` (`200`, contains `"CloudWise"`).
12. Deletes both test scenarios (`200`) and confirms subsequent `GET` returns `404`.
13. Cleans up any leftover test scenarios and terminates the server in a `finally` block.
