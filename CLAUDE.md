# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project layout

The repo root holds only the [app/](app/) directory — that's the actual workspace. All commands below must run from inside [app/](app/), not from the repo root.

## Commands

All from [app/](app/):

- `npm run dev` — start Vite dev server (HMR)
- `npm run build` — type-check (`tsc -b`) then build to `dist/`. Type errors fail the build.
- `npm run lint` — ESLint (flat config, TS + react-hooks + react-refresh)
- `npm run preview` — preview the production build

There is no test framework configured.

## What this app does

Jesmonite Calculator — a single-page tool that converts a target volume/weight into the powder + liquid weights needed to mix a Jesmonite acrylic-mineral composite. Two product variants (AC100 and AC730) with different mix ratios and densities, presented as tabs.

Three input modes per product (selected via buttons inside the tab):
1. **Concrete equivalence** — user enters the weight of concrete they would have used; output is the equal-volume Jesmonite mix.
2. **Volume (ft² × in)** — area + thickness; uses the imperial density (lbs/ft³).
3. **Water displacement** — fill the mould with water, enter the volume in ml.

## Where to edit what

- **Chemistry constants (mix ratios, densities)** — `CONSTANTS` object at the top of [app/src/App.tsx](app/src/App.tsx). This is the single source of truth; the calculation functions and the reference table at the bottom of the page both read from it. The reference table values are currently hard-coded as JSX rather than derived from `CONSTANTS` — if you change a density or ratio, update both.
- **Calculation logic** — the three pure functions `calculateFromConcrete`, `calculateFromVolume`, `calculateFromWaterVolume` in the same file. They all return `{ totalWeight, powderWeight, liquidWeight }` in kg, rounded to 2 dp.
- **UI** — `CalculatorSection` is a single reusable component rendered twice (once per product) inside the `<Tabs>` in `App`. Adding a new product = a new `CONSTANTS` entry + a new `<TabsTrigger>`/`<TabsContent>` pair.

## Stack notes

- **React 19 + Vite 7 + TypeScript 5.9**, strict mode on. `base: './'` in [app/vite.config.ts](app/vite.config.ts) — builds emit relative asset paths, so the bundle works when served from any subpath.
- **shadcn/ui** is already wired up (new-york style, slate base, CSS variables, lucide icons). 40+ primitives are pre-installed in [app/src/components/ui/](app/src/components/ui/). Prefer adding new primitives via the shadcn CLI (`npx shadcn@latest add <name>`) rather than hand-writing them — `components.json` is configured.
- **Path alias** `@/` → `app/src/` (configured in both [app/vite.config.ts](app/vite.config.ts) and [app/tsconfig.app.json](app/tsconfig.app.json)). Use `@/components/...` imports.
- **Tailwind v3.4** (not v4) with `tailwindcss-animate` and `tw-animate-css`. The shadcn theme variables live in [app/src/index.css](app/src/index.css).
- [app/vite.config.ts](app/vite.config.ts) loads `kimi-plugin-inspect-react` — this is a codegen tooling plugin (annotates JSX with source-location attrs for an external inspector). Leave it in place unless you have a reason to remove it.
