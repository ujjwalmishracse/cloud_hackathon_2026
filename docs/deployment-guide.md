# Deployment Guide

CloudWise is configured for deployment on **Vercel** with **Neon PostgreSQL**. Both support free-tier plans for eligible projects (check current provider limits before deploying).

## Repository Deployment Configuration

### `vercel.json`
```json
{
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "outputDirectory": ".next"
}
```

### `.vercelignore`
Excludes local secrets, caches, tooling metadata, and build artifacts during CLI deploys:
- `.env*`
- `.neon`
- `.agents`, `.codex`
- `.git`, `.vercel`
- `node_modules`, `.next`
- `*.tsbuildinfo`

### `next.config.ts`
Sets `poweredByHeader: false` to omit the `X-Powered-By` response header.

## Deployment Checklist

1. **Provision & Migrate the Database**
   - In the Neon Console, copy the **pooled** connection string (`DATABASE_URL`) and optionally the **direct** connection string (`DATABASE_URL_UNPOOLED`).
   - Run `npm run db:check` and `npm run db:migrate` against the target database **before** sending traffic to the deployment.

2. **Configure Vercel Environment Variables**
   Under **Project Settings → Environment Variables**, configure:
   - `DATABASE_URL` (required, pooled Neon URL with `sslmode=require`)
   - `DATABASE_URL_UNPOOLED` (optional, if running migrations in CI/CD)
   - `ROLL_NO` (optional, displayed in `/health`)
   - `GIT_COMMIT_SHA` (optional; Vercel automatically provides `VERCEL_GIT_COMMIT_SHA`, which `src/lib/health.ts` reads as fallback)

3. **Deploy**
   - Connect the GitHub repository in Vercel and deploy from `main`, or use the Vercel CLI.
   - Vercel executes `npm run build` (`next build --webpack`) and serves `.next`.

4. **Post-Deploy Verification**
   - Check `GET https://<your-domain>/health` and `GET https://<your-domain>/api/health` for:
     - HTTP `200`
     - `"application": "ok"`
     - `"database": "connected"`
     - Expected `"commit_hash"`
   - Open `/` in a browser and confirm the top-right badge displays **Database connected**.
   - Create and delete a sample scenario to verify end-to-end persistence.

## Note on Authentication

Because `/api/scenarios` and `/scenario/[id]` are publicly accessible without authentication, avoid storing confidential or production customer data on a public deployment.
