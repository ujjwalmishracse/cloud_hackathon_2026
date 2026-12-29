# API Route Handlers (`src/app/api`)

This directory implements CloudWise's REST API endpoints using Next.js App Router Route Handlers. All handlers explicitly declare `export const runtime = "nodejs"` so they can use the PostgreSQL `pg` client and Node.js built-ins.

## Endpoints

| Method | Path | Handler File | Dynamic | Success |
|---|---|---|---|---|
| `POST` | `/api/estimate` | `estimate/route.ts` | Default (POST) | `201 Created` |
| `GET` | `/api/scenarios` | `scenarios/route.ts` | `force-dynamic` | `200 OK` |
| `POST` | `/api/scenarios` | `scenarios/route.ts` | `force-dynamic` | `201 Created` |
| `GET` | `/api/scenarios/[id]` | `scenarios/[id]/route.ts` | `force-dynamic` | `200 OK` |
| `DELETE` | `/api/scenarios/[id]` | `scenarios/[id]/route.ts` | `force-dynamic` | `200 OK` |
| `GET` | `/api/health` | `health/route.ts` | `force-dynamic` | `200 OK` (or `503`) |

> Note: A root-level alias `GET /health` is also exposed by `src/app/health/route.ts` and re-exports the same `health` handler from `@/lib/health`.

## Shared Behavior

- `POST /api/estimate` and `POST /api/scenarios` both delegate directly to `createScenarioResponse()` in `src/lib/api.ts`.
- Invalid JSON or failed Zod validation returns `400 Bad Request`.
- Invalid UUID parameters on `/api/scenarios/[id]` return `400 Bad Request`; valid UUIDs that do not exist return `404 Not Found`.
- Database errors return `503 Service Unavailable` with a sanitized JSON message.
- Health checks return `200` when the database responds to `SELECT 1`, or `503` when unavailable, with `Cache-Control: no-store`.

## Access Control Note

All scenario endpoints are public and unauthenticated, including `DELETE /api/scenarios/[id]`. See [`docs/security-and-privacy.md`](../../../docs/security-and-privacy.md) for deployment considerations.

For full request/response schemas and examples, see [`docs/api-reference.md`](../../../docs/api-reference.md).
