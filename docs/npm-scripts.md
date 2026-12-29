# npm Scripts

Reference for all scripts defined in [`package.json`](../package.json).

| Script | Exact Command | Requires DB | Requires Build | Purpose |
|---|---|---|---|---|
| `npm run dev` | `next dev --webpack` | Runtime (for API/UI data) | No | Starts local development server on `http://localhost:3000`. |
| `npm run build` | `next build --webpack` | No | — | Compiles the production Next.js bundle into `.next/`. |
| `npm start` | `next start` | Runtime | Yes | Starts the production server from `.next/`. |
| `npm run lint` | `eslint .` | No | No | Runs ESLint 9 across the repository (ignoring `.next/**`, `node_modules/**`, `next-env.d.ts`). |
| `npm run typecheck` | `tsc --noEmit` | No | No | Runs strict TypeScript type checking without emitting files. |
| `npm test` | `tsx --test tests/*.test.ts` | No | No | Executes unit tests in `tests/` via Node's built-in test runner. |
| `npm run test:api` | `tsx scripts/test-api.ts` | Yes (migrated) | Yes | Starts a temporary production server on a random loopback port and runs end-to-end API and restart persistence tests. |
| `npm run db:migrate` | `tsx scripts/migrate.ts` | Yes | No | Applies pending `.sql` migrations from `migrations/`. |
| `npm run db:check` | `tsx scripts/check-db.ts` | Yes | No | Executes `SELECT 1` to verify `DATABASE_URL` connectivity. |

## Notes on Flags

- `--webpack` is explicitly passed to both `next dev` and `next build` to select the webpack bundler rather than Turbopack.
- `tsx --test tests/*.test.ts` runs all `.test.ts` files in `tests/` using `node:test`.

## Typical Workflows

### Offline Code Verification (No Database Required)
```powershell
npm run typecheck
npm run lint
npm test
npm run build
```

### Database Setup & Verification
```powershell
npm run db:check
npm run db:migrate
```

### Full Live Verification
```powershell
npm run build
npm run test:api
```
