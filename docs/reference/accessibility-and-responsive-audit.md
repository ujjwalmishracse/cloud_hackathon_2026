# Accessibility and Responsive Audit

Factual inventory of accessibility attributes and responsive layout rules currently present in CloudWise's UI components and stylesheet.

## Accessibility Features Implemented

| Area | Location | Implementation |
|---|---|---|
| Document language | `src/app/layout.tsx` | `<html lang="en" className="antialiased">` |
| Decorative SVGs | `src/components/Icon.tsx`, `src/components/CloudIllustration.tsx` | `aria-hidden="true"` on icons and decorative hero illustration |
| Dynamic input labels | `src/app/estimate/page.tsx` | `aria-label={"Traffic at " + String(i).padStart(2,"0") + ":00"}` on all 24 hour inputs |
| Delete action labels | `src/components/ScenarioList.tsx` | `aria-label={"Delete " + s.scenarioName}` on each row's icon-only button |
| Table actions header | `src/components/ScenarioList.tsx` | `<span className="sr-only">Actions</span>` inside `<th>` |
| Error announcements | `src/app/estimate/page.tsx`, `src/components/ScenarioDetail.tsx` | `role="alert"` on submission and scenario-load error banners |
| Keyboard focus outlines | `src/app/globals.css` | `outline-offset: 3px` on `button, a, input, select`; explicit `:focus` outline (`2px solid #a9c3ff`) on inputs and selects |
| Semantic form labels | `src/app/estimate/page.tsx`, `src/app/compare/page.tsx` | Every input, select, and checkbox wrapped inside a `<label>` element |
| Horizontal table overflow | `src/app/globals.css` | `.table-wrap { width: 100%; overflow-x: auto; }` prevents clipping on narrow viewports |

## Responsive Breakpoints (`src/app/globals.css`)

| Viewport Width | Layout Adjustments |
|---|---|
| `> 1000px` (Desktop) | `238px` sticky sidebar; 3-column KPI grid; 2-column form grid; 6-column 24-hour input grid; 2×2 chart grid; hero illustration visible. |
| `<= 1000px` (Tablet) | Sidebar narrows to `190px`; compact metric padding (`13px`) and `32px` icon; `.chart-grid` collapses to 1 column. |
| `<= 720px` (Mobile) | Sidebar becomes horizontal top bar with scrollable nav tabs (`overflow-x: auto`); `.brand small`, `.nav-caption`, `.sidebar-bottom`, and `.cloud-art` hide; KPI metrics and forms stack to 1 column; 24-hour grid becomes 3 columns; topbar shrinks to `45px`. |

## Potential Future Accessibility Improvements (Not Currently Implemented)

- Add `role="alert"` on the error notice inside `ScenarioList.tsx` (currently only `.notice.error`).
- Add `aria-live="polite"` on the database connectivity status badge in `Shell.tsx` and the copied-link confirmation state in `ScenarioDetail.tsx`.
- Replace `window.confirm()` on delete with an accessible in-app dialog if richer keyboard/screen-reader control is needed.
