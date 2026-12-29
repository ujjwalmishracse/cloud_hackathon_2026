# Code Quality and Configuration

This guide documents every root configuration file used by TypeScript, ESLint, Next.js, PostCSS, and Vercel.

## `tsconfig.json`

Key compiler settings:

| Option | Value | Effect |
|---|---|---|
| `target` | `"ES2022"` | Targets modern Node/browser JavaScript syntax. |
| `lib` | `["dom", "dom.iterable", "esnext"]` | Includes DOM and modern ECMAScript type definitions. |
| `strict` | `true` | Enables all strict TypeScript checks. |
| `noEmit` | `true` | Type-check only; Next.js handles compilation. |
| `module` / `moduleResolution` | `"esnext"` / `"bundler"` | Matches Next.js bundler resolution. |
| `isolatedModules` | `true` | Ensures each file can be transpiled independently. |
| `jsx` | `"react-jsx"` | Uses React's automatic JSX runtime. |
| `skipLibCheck` | `true` | Skips type checking of third-party `.d.ts` files. |
| `incremental` | `true` | Speeds up repeated type checks via `*.tsbuildinfo` (gitignored). |
| `paths` | `{ "@/*": ["./src/*"] }` | Enables `@/` imports pointing to `src/`. |
| `plugins` | `[{ "name": "next" }]` | Integrates Next.js App Router TypeScript plugin. |

## `eslint.config.mjs`

Uses ESLint 9 flat configuration:

- Extends `eslint-config-next/core-web-vitals` (`nextVitals`).
- Extends `eslint-config-next/typescript` (`nextTypescript`).
- Globally ignores `.next/**`, `node_modules/**`, and `next-env.d.ts`.

Run via `npm run lint`.

## `next.config.ts`

```ts
import type { NextConfig } from "next";
const config: NextConfig = { poweredByHeader: false };
export default config;
```

Disables the `X-Powered-By: Next.js` HTTP response header.

## `postcss.config.mjs`

```js
const config = {
  plugins: { "@tailwindcss/postcss": {} },
};
export default config;
```

Registers the Tailwind CSS v4 PostCSS plugin consumed by `src/app/globals.css` (`@import "tailwindcss";`).

## `vercel.json`

```json
{
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "outputDirectory": ".next"
}
```

Explicitly sets the Vercel framework preset, build command, and output directory.
