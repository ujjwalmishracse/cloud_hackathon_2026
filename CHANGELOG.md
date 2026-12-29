# Changelog

All notable changes to CloudWise (`cloud_hackathon_2026`) recorded from Git history. Dates reflect the actual commit dates on `main`.

## [Documentation & Maintenance] — 2026-12-29

### Added
- **Module READMEs** for `src/config`, `src/lib`, `src/app`, `src/app/api`, `src/components`, `migrations`, `scripts`, and `tests`.
- **Developer & Operator Guides (`docs/`)**: index, project structure, architecture, setup & installation, environment variables, dependencies & tech stack, npm scripts, code quality & config, REST API reference, data model & schema, recommendation engine, cost calculation model, elasticity simulation, traffic templates, frontend routes & UI, usage walkthrough, database operations, testing guide, deployment guide, security & privacy, troubleshooting, maintenance & operations, contributing, and glossary.
- **Diagrams (`docs/diagrams/`)**: API request lifecycle sequence diagrams, recommendation/VM decision flowcharts, and elasticity state machine timeline.
- **Machine-Readable API Spec (`docs/api/openapi.yaml`)**: OpenAPI 3.1.0 specification covering all endpoints and schemas.
- **Sample Payloads (`docs/examples/`)**: Valid JSON request payloads for Campus portal, College ERP, Food Delivery, E-commerce, and Normal Office Workload, plus usage guide.
- **Benchmarks (`docs/benchmarks/`)**: Verified template cost/elasticity comparison, VM tier selection breakpoint analysis, and 1-hour scaling delay analysis.
- **Cross-Layer Reference Matrices (`docs/reference/`)**: Validation rules matrix, error catalog, HTTP caching/headers table, accessibility & responsive audit, and server/client module boundary map.
- **Operations & Governance**: Backup/recovery guide, operational runbook, ADR-001 architecture decision record, `.github/PULL_REQUEST_TEMPLATE.md`, and this `CHANGELOG.md`.

### Unchanged
- All existing application source code, UI, configuration files, dependencies, migrations, scripts, tests, and root `README.md` remain completely unmodified.

## [Initial Release & Diagrams] — 2026-12-27

### Added
- Initialized repository with `README.md` (`909cd5d`).
- Implemented CloudWise Next.js App Router application (`8b9b2f1`):
  - Workload recommendation, cost calculation, and 1-hour delayed elasticity engine (`src/lib/workload.ts`, `src/config/cloudConfig.ts`).
  - PostgreSQL schema (`migrations/001_create_scenarios.sql`), `pg.Pool` data access, REST API endpoints (`/api/estimate`, `/api/scenarios`, `/api/scenarios/[id]`, `/api/health`, `/health`).
  - Dashboard, Estimate form, Saved Scenarios, Compare, Methodology, Results, and Shareable Scenario pages with Recharts visualizations.
  - Database check/migrate scripts, unit tests (`tests/workload.test.ts`), live API test script (`scripts/test-api.ts`), and Vercel deployment configuration.
- Added architecture diagram assets `architecture.png` and `architecture.svg` (`a76f2da`).

### Removed
- Removed superseded `architecture.md` after committing the diagram image and SVG (`0a11a37`).
