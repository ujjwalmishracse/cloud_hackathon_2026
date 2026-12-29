# Security and Privacy

This document summarizes the security controls currently implemented in CloudWise and clearly records known limitations.

## Implemented Safeguards

1. **Strict Input Validation (`zod`)**
   - `workloadSchema` enforces finite bounds (`0..1_000_000_000`), positive integer users, trimmed name length `1..120`, exact 24-element traffic arrays, and allowed `hostingPreference` enum values.
   - `idSchema` (`z.uuid()`) validates dynamic route IDs before querying PostgreSQL.

2. **Parameterized SQL Queries**
   - All CRUD statements in `src/lib/scenarios.ts` pass values as `$1, $2, ...` query parameters rather than string concatenation.
   - Database-level `CHECK` constraints in `001_create_scenarios.sql` provide defense in depth.

3. **Error Sanitization**
   - `databaseError()` in `src/lib/api.ts` returns a static message (`"Database unavailable. Check DATABASE_URL and run the migrations."`) without forwarding raw `pg` errors or connection strings.
   - `src/lib/health.ts`, `scripts/check-db.ts`, and `scripts/migrate.ts` similarly suppress raw driver details.

4. **Server-Only Credentials & Ignore Rules**
   - No `NEXT_PUBLIC_*` environment variables exist. `DATABASE_URL` is read only inside server modules/scripts.
   - `.gitignore` excludes `.env`, `.env.*` (except `.env.example`), `.vercel/`, and `.neon`.
   - `.vercelignore` excludes `.env*` and `.neon`.

5. **HTTP Headers & Caching**
   - `next.config.ts` sets `poweredByHeader: false`.
   - `GET /health` and `GET /api/health` return `Cache-Control: no-store`.
   - Client fetches for `/health` and `/api/scenarios*` pass `cache: "no-store"`.

## Known Limitations (Not Implemented)

- **No Authentication or Authorization**: All API endpoints (`GET`, `POST`, `DELETE`) are public. Anyone who knows a scenario UUID can view or delete it.
- **Public Share Links**: `/scenario/[id]` exposes the saved workload to anyone with the link.
- **No Rate Limiting**: Endpoints do not enforce per-IP throttling or payload quotas beyond framework defaults and Zod field limits.
- **Client-Side Confirmation Only for Delete**: Deletion relies on `window.confirm` in the UI; the `DELETE /api/scenarios/[id]` endpoint itself requires no token or confirmation header.

Before using CloudWise with private or multi-user data, add authentication, per-user ownership checks, authorization on `GET`/`DELETE`, and rate limiting.
