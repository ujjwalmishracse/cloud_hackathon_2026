## Summary

Describe what this pull request changes and why.

## Type of Change

- [ ] Documentation update
- [ ] Bug fix
- [ ] Feature / enhancement
- [ ] Database migration (`migrations/00X_*.sql`)
- [ ] Maintenance / tooling

## Verification Checklist

- [ ] `npm run typecheck` passes
- [ ] `npm run lint` passes
- [ ] `npm test` passes
- [ ] `npm run build` passes
- [ ] If API or DB behavior changed: `npm run db:check`, `npm run db:migrate`, and `npm run test:api` pass

## Safety & Preservation Checklist

- [ ] No secrets, `.env*`, `.neon`, or `.vercel/` files are committed
- [ ] Previously applied SQL migration files were not edited
- [ ] Pricing/scaling parameters remain centralized in `src/config/cloudConfig.ts`
- [ ] Server-only modules (`db.ts`, `scenarios.ts`, `api.ts`, `health.ts`) are not imported into Client Components
- [ ] Relevant documentation (`docs/` or module `README.md`) is updated if behavior changed
