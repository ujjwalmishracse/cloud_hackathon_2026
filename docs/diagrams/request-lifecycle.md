# Request Lifecycle Diagrams

Sequence diagrams illustrating end-to-end execution paths through CloudWise's Next.js App Router and PostgreSQL layer.

## `POST /api/estimate` (and `POST /api/scenarios`)

```mermaid
sequenceDiagram
  autonumber
  actor User
  participant Page as /estimate (Client)
  participant Route as POST /api/estimate
  participant Api as src/lib/api.ts
  participant Engine as src/lib/workload.ts
  participant Repo as src/lib/scenarios.ts
  participant DB as Neon PostgreSQL

  User->>Page: Fill form & click "Calculate and save"
  Page->>Engine: workloadSchema.safeParse(payload)
  alt Client validation fails
    Page-->>User: Render inline .notice.error
  else Client validation passes
    Page->>Route: fetch("/api/estimate", POST JSON)
    Route->>Api: createScenarioResponse(request)
    Api->>Api: request.json()
    alt Malformed JSON
      Api-->>Page: 400 { error: "Request body must be valid JSON." }
    else Valid JSON
      Api->>Engine: workloadSchema.safeParse(body)
      alt Schema validation fails
        Api-->>Page: 400 { error: "Invalid workload.", details: [...] }
      else Valid workload
        Api->>Repo: saveScenario(parsed.data)
        Repo->>Engine: calculate(w) [recommend + costs + elasticity]
        Repo->>DB: INSERT INTO scenarios (...) RETURNING *
        alt Database error
          Api-->>Page: 503 { error: "Database unavailable..." }
        else Insert succeeded
          DB-->>Repo: Saved row
          Repo-->>Api: fromRow(row) -> Scenario
          Api-->>Page: 201 { scenario, costBreakdown }
          Page->>Page: router.push("/results/" + scenario.id)
        end
      end
    end
  end
```

## `GET /health` (and `GET /api/health`)

```mermaid
sequenceDiagram
  autonumber
  participant Client as Shell.tsx / Probe
  participant Route as GET /health or /api/health
  participant Health as src/lib/health.ts
  participant DB as Neon PostgreSQL
  participant Git as git rev-parse HEAD

  Client->>Route: GET (cache: "no-store")
  Route->>Health: health()
  Health->>DB: SELECT 1
  alt Query succeeds
    Note over Health: connected = true (HTTP 200)
  else Query throws
    Note over Health: connected = false (HTTP 503)
  end
  alt GIT_COMMIT_SHA or VERCEL_GIT_COMMIT_SHA set
    Note over Health: Use env var as commit_hash
  else Env vars unset
    Health->>Git: execFileSync (2000ms timeout)
    Note over Health: Use stdout or null on error
  end
  Health-->>Client: JSON + Cache-Control: no-store
```

## `GET` / `DELETE /api/scenarios/[id]`

```mermaid
sequenceDiagram
  autonumber
  participant Client
  participant Route as /api/scenarios/[id]
  participant Zod as idSchema (z.uuid())
  participant Repo as src/lib/scenarios.ts
  participant DB as Neon PostgreSQL

  Client->>Route: GET or DELETE with [id]
  Route->>Zod: safeParse(id)
  alt Invalid UUID
    Route-->>Client: 400 { error: "Invalid scenario ID." }
  else Valid UUID
    Route->>Repo: getScenario(id) or deleteScenario(id)
    Repo->>DB: SELECT / DELETE WHERE id = $1
    alt DB unavailable
      Route-->>Client: 503 { error: "Database unavailable..." }
    else No matching row
      Route-->>Client: 404 { error: "Scenario not found." }
    else Row found / deleted
      Route-->>Client: 200 { scenario } or { deleted: true }
    end
  end
```
