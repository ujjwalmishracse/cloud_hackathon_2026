# Setup and Installation

Follow these steps to run CloudWise locally with a PostgreSQL database (such as Neon Free).

## Prerequisites

- **Node.js** `20.9` or newer (required by Next.js 16).
- **npm** (bundled with Node.js).
- **PostgreSQL database** (recommended: a [Neon](https://console.neon.tech/) project).

## 1. Install Dependencies

From the repository root:

```powershell
npm install
```

## 2. Configure Environment Variables

Copy the example environment file **only if** `.env.local` does not already exist (do not overwrite an existing linked Neon file):

```powershell
if (!(Test-Path .env.local)) { Copy-Item .env.example .env.local }
```

Edit `.env.local` and set:

```dotenv
DATABASE_URL=postgresql://<user>:<password>@<pooled-host>/<db>?sslmode=require
DATABASE_URL_UNPOOLED=postgresql://<user>:<password>@<direct-host>/<db>?sslmode=require
ROLL_NO=<your-roll-number>
GIT_COMMIT_SHA=<optional-commit-sha>
```

- Copy the **pooled** connection string from the Neon Console (**Connect**) into `DATABASE_URL`.
- Optionally set `DATABASE_URL_UNPOOLED` to the **direct** connection string so migrations run without pooling.
- Keep SSL enabled (`sslmode=require`).
- Never commit `.env.local` or `.env`.

See [Environment Variables](./environment-variables.md) for full details.

## 3. Verify Database Connectivity

```powershell
npm run db:check
```

Expected output:

```text
PostgreSQL connection successful.
```

## 4. Apply Database Migrations

```powershell
npm run db:migrate
```

On a fresh database, expected output includes:

```text
Applied 001_create_scenarios.sql
Migrations are up to date.
```

Re-running `npm run db:migrate` is safe and idempotent; already-applied migrations recorded in `schema_migrations` are skipped.

## 5. Start the Development Server

```powershell
npm run dev
```

Open `http://localhost:3000` in your browser. The top-right header badge checks `GET /health` and displays **Database connected** when PostgreSQL is reachable.

## 6. Optional Production Build Check

```powershell
npm run typecheck
npm run lint
npm test
npm run build
npm start
```

To run the automated live API verification suite against the production build:

```powershell
npm run test:api
```
