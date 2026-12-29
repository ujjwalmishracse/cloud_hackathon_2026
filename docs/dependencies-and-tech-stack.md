# Dependencies and Tech Stack

All versions below are taken directly from [`package.json`](../package.json).

## Runtime Dependencies

| Package | Version Range | Where Used | Purpose |
|---|---|---|---|
| `next` | `^16.0.0` | App Router pages, layouts, API routes, CLI scripts | Full-stack React framework serving UI and server route handlers. |
| `react` | `^19.0.0` | All pages and components | UI component library. |
| `react-dom` | `^19.0.0` | Rendered by Next.js | Browser/server DOM rendering for React 19. |
| `pg` | `^8.13.0` | `src/lib/db.ts`, `scripts/migrate.ts` | PostgreSQL client and connection pool (`Pool`). |
| `zod` | `^4.0.0` | `src/lib/workload.ts`, `src/app/estimate/page.tsx`, `src/app/api/scenarios/[id]/route.ts` | Runtime schema validation (`workloadSchema`, `z.uuid()`). |
| `recharts` | `^3.0.0` | `src/components/Charts.tsx` | Responsive SVG charts (`AreaChart`, `LineChart`, `BarChart`). |
| `dotenv` | `^17.0.0` | `scripts/env.ts` | Loads `.env.local` and `.env` for standalone CLI database scripts. |

## Development Dependencies

| Package | Version Range | Where Used | Purpose |
|---|---|---|---|
| `typescript` | `^5.7.0` | `npm run typecheck`, IDE tooling | Static type checking across `.ts` and `.tsx` files. |
| `tsx` | `^4.19.0` | `test`, `test:api`, `db:migrate`, `db:check` | Executes TypeScript files directly without a manual compile step. |
| `tailwindcss` | `^4.3.5` | `src/app/globals.css` (`@import "tailwindcss";`) | Utility-first CSS framework (v4). |
| `@tailwindcss/postcss` | `^4.3.5` | `postcss.config.mjs` | PostCSS integration plugin for Tailwind CSS v4. |
| `postcss` | `^8.5.35` | Next.js CSS pipeline | CSS processing toolchain. |
| `eslint` | `^9.0.0` | `npm run lint`, `eslint.config.mjs` | Linter using flat configuration format. |
| `eslint-config-next` | `^16.0.0` | `eslint.config.mjs` | Next.js Core Web Vitals and TypeScript lint rules. |
| `@types/node` | `^22.0.0` | `node:crypto`, `node:fs/promises`, `node:test`, `node:child_process`, etc. | Node.js TypeScript definitions. |
| `@types/pg` | `^8.11.0` | `src/lib/db.ts`, `scripts/migrate.ts` | Type definitions for `pg`. |
| `@types/react` | `^19.0.0` | All `.tsx` files | Type definitions for React 19. |
| `@types/react-dom` | `^19.0.0` | All `.tsx` files | Type definitions for React DOM 19. |

## Built-in Node.js Modules Used

- `node:crypto` (`randomUUID`) — Generates scenario UUIDs and test names.
- `node:child_process` (`execFileSync`, `spawn`) — Reads git commit SHA in health endpoint and starts Next.js in `test-api.ts`.
- `node:fs/promises` (`readFile`, `readdir`) — Reads SQL files during migrations.
- `node:path` (`join`) — Resolves migration file paths safely.
- `node:net` (`createServer`) — Allocates a free ephemeral port on `127.0.0.1` in `test-api.ts`.
- `node:test` and `node:assert/strict` — Zero-dependency unit testing and assertions.

## Platform / External Services

- **PostgreSQL / Neon** — Serverless PostgreSQL storage for saved scenarios and migration history.
- **Vercel** (optional) — Hosting target configured via `vercel.json`.
