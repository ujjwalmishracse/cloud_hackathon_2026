# API Reference

CloudWise exposes JSON REST endpoints implemented with Next.js App Router Route Handlers (`runtime = "nodejs"`).

> **Authentication:** All endpoints are currently public and unauthenticated. Do not expose this API to sensitive or multi-tenant production data without adding authentication and authorization.

## Endpoint Summary

| Method | Path | Purpose | Status Codes |
|---|---|---|---|
| `POST` | `/api/estimate` | Validate, calculate, and persist a workload scenario | `201`, `400`, `503` |
| `POST` | `/api/scenarios` | Same handler as `POST /api/estimate` | `201`, `400`, `503` |
| `GET` | `/api/scenarios` | List all saved scenarios (newest first) | `200`, `503` |
| `GET` | `/api/scenarios/[id]` | Retrieve a single scenario by UUID | `200`, `400`, `404`, `503` |
| `DELETE` | `/api/scenarios/[id]` | Delete a single scenario by UUID | `200`, `400`, `404`, `503` |
| `GET` | `/health` | Check application and database status | `200`, `503` |
| `GET` | `/api/health` | Same handler as `GET /health` | `200`, `503` |

## Request Schema (`workloadSchema`)

Used by both `POST /api/estimate` and `POST /api/scenarios`:

| Field | Type | Constraints | Default |
|---|---|---|---|
| `scenarioName` | `string` | Trimmed length `1..120` | Required |
| `users` | `number` | Finite integer, `1..1_000_000_000` | Required |
| `storageGb` | `number` | Finite number, `0..1_000_000_000` | Required |
| `dataTransferGb` | `number` | Finite number, `0..1_000_000_000` | Required |
| `osControlRequired` | `boolean` | Boolean | Required |
| `campusDataRequired` | `boolean` | Boolean | Required |
| `trafficCurve` | `number[]` | Exact length `24`, each item finite `0..1_000_000_000` | Required |
| `hostingPreference` | `"managed" \| "subscription"` | Enum | `"managed"` |
| `sharedOrganizations` | `boolean` | Boolean | `false` |

### Example Request

```json
{
  "scenarioName": "Campus portal",
  "users": 800,
  "storageGb": 20,
  "dataTransferGb": 10,
  "osControlRequired": false,
  "campusDataRequired": true,
  "trafficCurve": [5,5,5,5,5,5,20,40,80,100,120,120,100,100,90,80,60,40,20,15,10,10,5,5],
  "hostingPreference": "managed",
  "sharedOrganizations": false
}
```

### Example PowerShell Call

```powershell
$body = @{
  scenarioName = "Campus portal"
  users = 800
  storageGb = 20
  dataTransferGb = 10
  osControlRequired = $false
  campusDataRequired = $true
  trafficCurve = @(5,5,5,5,5,5,20,40,80,100,120,120,100,100,90,80,60,40,20,15,10,10,5,5)
  hostingPreference = "managed"
  sharedOrganizations = $false
} | ConvertTo-Json

Invoke-RestMethod -Method Post -Uri "http://localhost:3000/api/estimate" -ContentType "application/json" -Body $body
```

## Endpoints

### `POST /api/estimate` and `POST /api/scenarios`

- **201 Created**: Returns `{ scenario, costBreakdown }`, where `costBreakdown` equals `scenario.costs` (the 5 monthly cost objects).
- **400 Bad Request** (malformed JSON):
  ```json
  { "error": "Request body must be valid JSON." }
  ```
- **400 Bad Request** (schema failure):
  ```json
  {
    "error": "Invalid workload.",
    "details": [{ "field": "users", "message": "Too small: expected number to be >0" }]
  }
  ```
- **503 Service Unavailable**:
  ```json
  { "error": "Database unavailable. Check DATABASE_URL and run the migrations." }
  ```

### `GET /api/scenarios`

- **200 OK**: Returns `{ scenarios: Scenario[] }`, ordered by `created_at DESC`.
- **503 Service Unavailable**: Same sanitized database error object.

### `GET /api/scenarios/[id]`

- **200 OK**: Returns `{ scenario: Scenario }`.
- **400 Bad Request**: `{ "error": "Invalid scenario ID." }` when `id` fails `z.uuid()`.
- **404 Not Found**: `{ "error": "Scenario not found." }`.
- **503 Service Unavailable**: Sanitized database error object.

### `DELETE /api/scenarios/[id]`

- **200 OK**: `{ "deleted": true }`.
- **400 Bad Request**: `{ "error": "Invalid scenario ID." }`.
- **404 Not Found**: `{ "error": "Scenario not found." }`.
- **503 Service Unavailable**: Sanitized database error object.

### `GET /health` and `GET /api/health`

Response always includes `Cache-Control: no-store`.

- **200 OK** (database responded to `SELECT 1`):
  ```json
  {
    "application": "ok",
    "database": "connected",
    "roll_no": null,
    "problem": 2,
    "commit_hash": "0a11a375a8d8d6fb8785eb0a8c199176a7b9fcc6"
  }
  ```
- **503 Service Unavailable** (database unreachable): Same structure with `"database": "unavailable"`.
