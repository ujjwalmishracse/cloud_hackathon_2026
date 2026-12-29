# CloudWise Documentation

Welcome to the developer and operator documentation for **CloudWise — Smart Cloud Cost & Service Advisor**.

> All pricing figures in this repository are simulated ABES Cloud rates in INR. CloudWise does not provision or purchase real cloud infrastructure.

## Getting Started

- [Setup and Installation](./setup-and-installation.md) — Local prerequisites, Neon configuration, migrations, and running the dev server.
- [Environment Variables](./environment-variables.md) — Reference for all environment variables and loading precedence.
- [Usage Walkthrough](./usage-walkthrough.md) — End-to-end guide to using the web interface.
- [npm Scripts](./npm-scripts.md) — Command reference for development, build, database, and test tasks.

## Architecture and Design

- [Project Structure](./project-structure.md) — Annotated map of tracked files and ignored local directories.
- [Architecture](./architecture.md) — System architecture, runtime boundaries, and request lifecycle.
- [Dependencies and Tech Stack](./dependencies-and-tech-stack.md) — Runtime and development packages from `package.json`.
- [Code Quality and Config](./code-quality-and-config.md) — TypeScript, ESLint, Next.js, PostCSS, and Tailwind configuration.
- [Frontend Routes and UI](./frontend-routes-and-ui.md) — Page routes, navigation shell, styling tokens, charts, and responsive breakpoints.

## Calculation Engine and Data Model

- [Recommendation Engine](./recommendation-engine.md) — Service model (`IaaS`/`PaaS`/`SaaS`) and deployment model (`Public`/`Private`/`Hybrid`/`Community`) rules.
- [Cost Calculation Model](./cost-calculation-model.md) — VM tier selection, hourly sizing, and formulas for all five options.
- [Elasticity Simulation](./elasticity-simulation.md) — One-hour scale-up/scale-down delay, SLA breach detection, and savings metrics.
- [Traffic Templates](./traffic-templates.md) — Complete 24-hour arrays and summaries for the four built-in workload profiles.
- [Data Model and Schema](./data-model-and-schema.md) — PostgreSQL schema, constraints, indexes, and TypeScript mappings.

## API, Operations, and Maintenance

- [API Reference](./api-reference.md) — Detailed REST endpoint specification, payloads, status codes, and examples.
- [Database Operations](./database-operations.md) — Connection pooling, migration locking, and Neon pooled vs unpooled URLs.
- [Testing Guide](./testing-guide.md) — Unit tests, live API verification script, and static checks.
- [Deployment Guide](./deployment-guide.md) — Deploying to Vercel with Neon PostgreSQL.
- [Security and Privacy](./security-and-privacy.md) — Current safeguards and known security boundaries.
- [Troubleshooting](./troubleshooting.md) — Exact error messages and diagnostic steps.
- [Maintenance and Operations](./maintenance-and-operations.md) — Operational notes, known limitations, and change checklists.
- [Contributing](./contributing.md) — Guidelines for safe documentation and code updates.
- [Glossary](./glossary.md) — Definitions of domain and technical terms used in CloudWise.

## Module READMEs

- [`src/config/README.md`](../src/config/README.md)
- [`src/lib/README.md`](../src/lib/README.md)
- [`src/app/README.md`](../src/app/README.md)
- [`src/app/api/README.md`](../src/app/api/README.md)
- [`src/components/README.md`](../src/components/README.md)
- [`migrations/README.md`](../migrations/README.md)
- [`scripts/README.md`](../scripts/README.md)
- [`tests/README.md`](../tests/README.md)
