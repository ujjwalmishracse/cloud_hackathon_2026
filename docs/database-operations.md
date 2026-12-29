# Database Operations

CloudWise uses PostgreSQL via the `pg` driver (`Pool`). It is designed to work cleanly with Neon Free (pooled endpoint for web traffic and optional unpooled endpoint for migrations).

## Connection Pool Configuration (`src/lib/db.ts`)

| Setting | Value | Rationale |
|---|---|---|
| Singleton cache | `globalThis.cloudwisePool` | Reuses one pool across Next.js hot reloads and warm serverless invocations. |
| `max` | `5` | Keeps per-instance connection usage small on serverless hosts. |
| `connectionTimeoutMillis` | `8000` (8 s) | Prevents requests from hanging indefinitely on unreachable hosts. |
| `idleTimeoutMillis` | `10000` (10 s) | Releases idle connections promptly. |

If `DATABASE_URL` is missing or still equals the placeholder `"your_neon_connection_string"`, `getPool()` throws `"DATABASE_URL is not configured"`.

## Pooled vs Direct Connections

- **`DATABASE_URL` (pooled)**: Used by the Next.js app (`src/lib/db.ts`) and `npm run db:check`. Suitable for concurrent short-lived HTTP queries.
- **`DATABASE_URL_UNPOOLED` (direct, optional)**: Preferred by `npm run db:migrate`. Opens a dedicated pool with `max: 1` and `connectionTimeoutMillis: 10000`. Falls back to `DATABASE_URL` when unset.

## Migration Locking & Idempotency (`scripts/migrate.ts`)

```text
BEGIN
  └─ SELECT pg_advisory_xact_lock(74209136)
  └─ CREATE TABLE IF NOT EXISTS schema_migrations (...)
  └─ For each sorted *.sql file in migrations/:
       ├─ Skip if name exists in schema_migrations
       ├─ Execute SQL file
       └─ INSERT INTO schema_migrations (name) VALUES ($1)
COMMIT (or ROLLBACK on error)
```

- Advisory lock key `74209136` serializes concurrent migration runs safely.
- Because `schema_migrations` tracks applied filenames inside the same transaction, a failed migration rolls back cleanly without leaving partial records.

## Operational Commands

```powershell
# Verify connectivity
npm run db:check

# Apply pending migrations
npm run db:migrate
```

## Scaling Notes

On serverless platforms, web compute scales horizontally automatically, so database connection limits and query throughput are the first likely bottlenecks under load. Note that the 800-user workload described in the project brief has **not** been load-tested against Neon Free. Monitor active connections and latency in the Neon Console before increasing traffic.
