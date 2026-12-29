# Environment Variables

All environment variables in CloudWise are read **on the server only** (no `NEXT_PUBLIC_*` variables are used).

## Variable Reference

| Variable | Required | Used By | Description |
|---|---|---|---|
| `DATABASE_URL` | **Yes** | `src/lib/db.ts`, `scripts/check-db.ts`, `scripts/migrate.ts` | PostgreSQL connection string used by the application pool (`pg.Pool`). For Neon, use the pooled endpoint with SSL enabled. Placeholder value `your_neon_connection_string` is explicitly rejected. |
| `DATABASE_URL_UNPOOLED` | No | `scripts/migrate.ts` | Optional direct (non-pooled) PostgreSQL connection string for running DDL migrations. Falls back to `DATABASE_URL` when unset or empty. |
| `ROLL_NO` | No | `src/lib/health.ts` | Returned as `roll_no` in `GET /health` and `GET /api/health`. Reports `null` when unset or empty. |
| `GIT_COMMIT_SHA` | No | `src/lib/health.ts` | Primary source for `commit_hash` in health responses. |
| `VERCEL_GIT_COMMIT_SHA` | No | `src/lib/health.ts` | Secondary source for `commit_hash` when `GIT_COMMIT_SHA` is unset (automatically injected by Vercel builds). If both are unset, `health.ts` falls back to running `git rev-parse HEAD` with a 2-second timeout, or returns `null`. |

## Template (`.env.example`)

```dotenv
DATABASE_URL=your_neon_connection_string
# Optional direct connection for migrations
DATABASE_URL_UNPOOLED=
ROLL_NO=
GIT_COMMIT_SHA=
```

## Loading Precedence

### Next.js Runtime (`dev`, `build`, `start`)
Next.js loads environment files automatically using its standard precedence (process environment > `.env.local` > `.env`).

### CLI Database Scripts (`db:check`, `db:migrate`)
`scripts/env.ts` uses `dotenv` to mirror Next.js local development precedence:

```ts
config({ path: ".env.local", quiet: true });
config({ path: ".env", quiet: true });
```

Because `dotenv` does not override already-set variables by default:
1. Existing shell / CI process environment variables take highest priority.
2. Values in `.env.local` take priority over `.env`.
3. Values in `.env` fill any remaining unset keys.

`scripts/test-api.ts` does not import `scripts/env.ts` because it spawns `next start`, which loads `.env.local` / `.env` directly.

## Secret Handling

- `.gitignore` excludes `.env` and `.env.*` while keeping `.env.example` tracked.
- `.vercelignore` excludes `.env*` so local credentials are never uploaded during CLI deploys.
- `src/lib/api.ts`, `src/lib/health.ts`, `scripts/check-db.ts`, and `scripts/migrate.ts` suppress raw driver error messages so connection strings are never leaked to HTTP clients or logs.
