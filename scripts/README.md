# Operational Scripts (`scripts`)

This directory contains TypeScript CLI utilities executed via `tsx` for environment loading, database connectivity checks, schema migrations, and live end-to-end API verification.

## Files

| File | npm Script | Purpose |
|---|---|---|
| `env.ts` | Imported by DB scripts | Loads `.env.local` then `.env` via `dotenv` without overriding existing environment variables. |
| `check-db.ts` | `npm run db:check` | Runs `SELECT 1` against `DATABASE_URL` and closes the pool cleanly. |
| `migrate.ts` | `npm run db:migrate` | Applies pending SQL files from `migrations/` inside a locked transaction. |
| `test-api.ts` | `npm run test:api` | Spawns a production Next.js server on a free loopback port and runs end-to-end CRUD and restart persistence checks. |

## Usage

```powershell
npm run db:check
npm run db:migrate
npm run build
npm run test:api
```

## Notes

- `check-db.ts` and `migrate.ts` catch errors and print generic messages without leaking connection strings or driver details, exiting with code `1`.
- `migrate.ts` prefers `DATABASE_URL_UNPOOLED` for direct DDL execution when configured.
- `test-api.ts` requires a completed production build (`npm run build`) and a reachable, migrated database because it spawns `node_modules/next/dist/bin/next start` on `127.0.0.1` and deletes the temporary scenarios it creates in a `finally` block.
- Notice `test-api.ts` does **not** import `./env`; Next.js itself reads `.env.local` / `.env` when `next start` runs.
