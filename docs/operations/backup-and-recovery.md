# Backup and Recovery

Procedures for backing up and restoring CloudWise's PostgreSQL tables (`scenarios` and `schema_migrations`).

## What Needs to Be Backed Up

| Table | Purpose | Restore Priority |
|---|---|---|
| `scenarios` | User-saved workloads and computed cost/elasticity snapshots | High |
| `schema_migrations` | Applied migration tracking (`001_create_scenarios.sql`, etc.) | High (keeps `db:migrate` idempotent) |

## Logical Backup (`pg_dump`)

Use the direct (unpooled) connection string (`DATABASE_URL_UNPOOLED`) when running `pg_dump`:

```powershell
pg_dump "$env:DATABASE_URL_UNPOOLED" `
  --format=custom `
  --no-owner `
  --no-acl `
  --table=scenarios `
  --table=schema_migrations `
  --file=cloudwise-backup.dump
```

> Never commit `.dump` or `.sql` backup files containing saved scenario data into the Git repository.

## Restore (`pg_restore`)

Restore into a clean target database or branch:

```powershell
pg_restore "$env:TARGET_DATABASE_URL_UNPOOLED" `
  --clean `
  --if-exists `
  --no-owner `
  --no-acl `
  cloudwise-backup.dump
```

## Neon Branching Option

For Neon PostgreSQL projects, creating a point-in-time branch in the Neon Console provides an instant isolated copy for testing migrations or recovery without touching the primary branch.

## Post-Restore Verification

1. Run `npm run db:check` against the restored database.
2. Run `npm run db:migrate` (should report `Migrations are up to date.` without re-applying `001_create_scenarios.sql`).
3. Verify row counts:
   ```sql
   SELECT count(*) FROM scenarios;
   SELECT name, applied_at FROM schema_migrations ORDER BY name;
   ```
4. Check `GET /health` returns HTTP `200` with `"database": "connected"`.
