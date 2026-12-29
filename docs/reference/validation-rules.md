# Validation Rules Matrix

Cross-layer comparison of every validation rule enforced in the browser form, Zod schemas, and PostgreSQL table constraints.

| Field | Client HTML (`estimate/page.tsx`) | Zod (`src/lib/workload.ts`) | PostgreSQL (`001_create_scenarios.sql`) |
|---|---|---|---|
| `id` (path param) | — | `idSchema = z.uuid()` | `uuid PRIMARY KEY` |
| `scenarioName` | `required`, `maxLength={120}` | `string().trim().min(1).max(120)` | `text NOT NULL CHECK (char_length(...) BETWEEN 1 AND 120)` |
| `users` | `required`, `type="number"`, `min="1"`, `step="1"` | `number().int().positive().max(1_000_000_000)` | `integer NOT NULL CHECK (users > 0)` |
| `storageGb` | `required`, `type="number"`, `min="0"`, `step="any"` | `number().finite().min(0).max(1_000_000_000)` | `numeric NOT NULL CHECK (storage_gb >= 0)` |
| `dataTransferGb` | `required`, `type="number"`, `min="0"`, `step="any"` | `number().finite().min(0).max(1_000_000_000)` | `numeric NOT NULL CHECK (data_transfer_gb >= 0)` |
| `osControlRequired` | checkbox (`boolean`) | `z.boolean()` | `boolean NOT NULL` |
| `campusDataRequired` | checkbox (`boolean`) | `z.boolean()` | `boolean NOT NULL` |
| `trafficCurve` | 24 inputs: `required`, `type="number"`, `min="0"`, `step="any"` | `array(nonnegative).length(24)` | `jsonb NOT NULL CHECK (jsonb_typeof(...) = 'array' AND jsonb_array_length(...) = 24)` |
| `hostingPreference` | `<select>` (`managed` / `subscription`) | `enum(["managed", "subscription"]).default("managed")` | `text NOT NULL CHECK (... IN ('managed', 'subscription'))` |
| `sharedOrganizations` | checkbox (`boolean`) | `boolean().default(false)` | `boolean NOT NULL DEFAULT false` |

## Subtle Differences

- **Whitespace-only `scenarioName`:** HTML `required` allows `"   "`, which Zod catches via `.trim().min(1)`.
- **Upper bound (`1_000_000_000`):** Enforced by Zod to prevent `Infinity` or extreme overflow values; PostgreSQL `integer` further caps `users` at `2,147,483,647`.
- **Empty numeric strings:** `estimate/page.tsx` explicitly checks `[users, storage, transfer, ...traffic].some(v => v.trim() === "")` before calling `Number(...)`, preventing empty fields from silently coercing to `0`.
