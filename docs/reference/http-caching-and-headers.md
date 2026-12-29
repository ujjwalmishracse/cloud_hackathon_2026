# HTTP Caching, Runtime, and Headers

Summary of Next.js runtime flags, caching directives, and HTTP headers configured across CloudWise.

## Route Handler Directives

| Endpoint | File | `runtime` | `dynamic` | Response `Cache-Control` |
|---|---|---|---|---|
| `POST /api/estimate` | `src/app/api/estimate/route.ts` | `"nodejs"` | Default (POST is uncached) | Next.js default |
| `GET /api/scenarios` | `src/app/api/scenarios/route.ts` | `"nodejs"` | `"force-dynamic"` | Next.js dynamic default |
| `POST /api/scenarios` | `src/app/api/scenarios/route.ts` | `"nodejs"` | `"force-dynamic"` | Next.js dynamic default |
| `GET /api/scenarios/[id]` | `src/app/api/scenarios/[id]/route.ts` | `"nodejs"` | `"force-dynamic"` | Next.js dynamic default |
| `DELETE /api/scenarios/[id]` | `src/app/api/scenarios/[id]/route.ts` | `"nodejs"` | `"force-dynamic"` | Next.js dynamic default |
| `GET /api/health` | `src/app/api/health/route.ts` | `"nodejs"` | `"force-dynamic"` | `no-store` (explicit) |
| `GET /health` | `src/app/health/route.ts` | `"nodejs"` | `"force-dynamic"` | `no-store` (explicit) |

## Client-Side Fetch Caching

| Caller | Endpoint | Option |
|---|---|---|
| `src/components/Shell.tsx` | `GET /health` | `{ cache: "no-store" }` |
| `src/components/ScenarioList.tsx` (`useScenarios`) | `GET /api/scenarios` | `{ cache: "no-store" }` |
| `src/components/ScenarioDetail.tsx` | `GET /api/scenarios/[id]` | `{ cache: "no-store" }` |
| `src/app/estimate/page.tsx` | `POST /api/estimate` | Default (POST) |
| `src/components/ScenarioList.tsx` (`remove`) | `DELETE /api/scenarios/[id]` | Default (DELETE) |

## Global Headers

- `next.config.ts` sets `poweredByHeader: false`, suppressing the `X-Powered-By: Next.js` header on all responses.
- No custom CORS, CSP, or HSTS headers are configured in `next.config.ts` or `vercel.json`.
