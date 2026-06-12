# PRD — Monolithic SPA Boilerplate (`WebStackBoiler`)

**Status:** Draft
**Owner:** Nick Tagliasacchi
**Date:** 2026-06-12
**Source stack:** `nicktagtech/nicktagportal` (slimmed to single app)

---

## 1. Summary

A reusable, single-application SPA starter that future web apps can clone and
run in minutes. It distills the `nicktagportal` stack — Vue 3.5, Vite 6,
Tailwind 4, Pinia, vue-router, TypeScript (strict), Vitest — into **one app, no
workspaces, no module federation**. Optimized for the common case: a self-
contained SPA shipped from a single build.

## 2. Goals

- One-command bootstrap: `bun install && bun dev` → running dev server.
- Opinionated, batteries-included defaults matching the portal's conventions.
- Zero micro-frontend machinery; nothing to delete before starting real work.
- Strict typecheck, lint, format, and test all green on a fresh clone.
- A clear `src/` layout that scales from a 1-page app to a 30-view app.

## 3. Non-Goals

- Module Federation / micro-frontends (see the separate federation PRD).
- Multi-package workspaces (`packages/ui`, `packages/types`).
- Backend / API layer, auth, or SSR (deliberately client-only).
- Deployment pipeline beyond a static-build target.

## 4. Target Users

Nick, scaffolding a new SPA or internal tool where one deployable bundle is the
whole product. Anyone who wants the portal's look-and-feel and tooling without
the monorepo overhead.

## 5. Tech Stack (locked)

| Layer            | Choice                                                                     | Version (from portal) |
| ---------------- | -------------------------------------------------------------------------- | --------------------- |
| Framework        | Vue                                                                        | ^3.5                  |
| Router           | vue-router                                                                 | ^4.5                  |
| State            | Pinia                                                                      | ^3 (latest)           |
| Build            | Vite                                                                       | ^6                    |
| Styling          | Tailwind CSS via `@tailwindcss/vite`                                       | ^4                    |
| Language         | TypeScript (strict)                                                        | ^5.7                  |
| Type-aware build | vue-tsc                                                                    | ^2.2                  |
| Test             | Vitest + happy-dom + `@vue/test-utils` + `@pinia/testing`                  | ^4                    |
| Coverage         | `@vitest/coverage-v8`                                                      | ^4                    |
| Lint             | ESLint flat config + `eslint-plugin-vue` + `@vue/eslint-config-typescript` | ^10 / ^14             |
| Format           | Prettier + `prettier-plugin-tailwindcss`                                   | ^3                    |
| Hooks            | husky + lint-staged                                                        | ^9 / ^16              |
| Dev UX           | `vite-plugin-vue-devtools`                                                 | ^7                    |
| Bundle audit     | `rollup-plugin-visualizer` (opt-in via `VITE_AUDIT=true`)                  | ^6                    |
| Runtime/PM       | Bun (npm fallback)                                                         | —                     |

## 6. Project Structure

```
WebStackBoiler/
├── index.html                  # theme-flash guard, app-version meta
├── package.json                # single app, no workspaces
├── vite.config.ts              # vue + tailwind + devtools + visualizer + version inject
├── vitest.config.ts
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
├── eslint.config.js
├── .prettierrc / .prettierignore
├── env.d.ts
├── public/
└── src/
    ├── main.ts                 # createApp → pinia → router → mount
    ├── App.vue                 # mounts layout, calls useTheme()
    ├── assets/main.css         # Tailwind entry + theme tokens
    ├── layouts/AppLayout.vue   # header/sidebar/footer shell + <router-view>
    ├── components/             # presentational components (+ __tests__)
    ├── composables/            # useTheme, useIntersectionObserver (+ __tests__)
    ├── config/features.ts      # typed feature flags
    ├── stores/                 # Pinia stores (+ __tests__)
    ├── views/                  # route-level pages
    └── router/index.ts         # routes + lazy-loaded views
```

> Difference from portal: `packages/ui` and `packages/types` are **folded into
> `src/components` and `src/types`**. The `@ui`/`@ntypes` aliases collapse to a
> single `@/*` → `./src/*` alias.

## 7. Functional Requirements

- **FR1 — Bootstrap.** `bun install` then `bun dev` serves the app with HMR.
- **FR2 — Routing.** vue-router with at least two example routes; views are
  lazy-loaded (`() => import(...)`).
- **FR3 — State.** Pinia installed; one example store with a unit test.
- **FR4 — Styling.** Tailwind 4 via the Vite plugin; `main.css` is the single
  style entry; no PostCSS config file needed.
- **FR5 — Theming.** `useTheme()` composable toggles light/dark and persists
  choice; `index.html` includes the no-flash transition guard from the portal.
  Theme tokens are self-contained (no private `@nick_tag_tech/themes` dep).
- **FR6 — Feature flags.** `src/config/features.ts` exports a typed flag object
  consumed by views/components, with a test.
- **FR7 — Version inject.** Build injects `__APP_VERSION__` and an
  `<meta name="app-version">` from `package.json`.
- **FR8 — Quality gates.** `typecheck`, `lint`, `format`, `test`,
  `test:coverage` scripts all pass on a clean checkout.
- **FR9 — Pre-commit.** husky + lint-staged run `eslint --fix` + `prettier` on
  staged `*.{ts,vue}` and `prettier` on `*.{css,json,md}`.
- **FR10 — Bundle audit.** `bun audit:bundle` builds with the visualizer and
  prints the report path.

## 8. NPM Scripts

```jsonc
{
  "dev": "vite",
  "build": "vue-tsc -b && vite build",
  "preview": "vite preview",
  "typecheck": "vue-tsc --noEmit",
  "lint": "eslint .",
  "format": "prettier --write .",
  "test": "vitest run",
  "test:watch": "vitest",
  "test:coverage": "vitest run --coverage",
  "audit:bundle": "VITE_AUDIT=true vite build",
  "prepare": "husky",
}
```

## 9. Acceptance Criteria

1. Fresh clone → `bun install && bun dev` serves a themed two-route app.
2. `bun run build` produces a static `dist/` with no type errors.
3. `bun test` passes with ≥1 component test and ≥1 store test.
4. `bun lint` and `bun run typecheck` exit 0.
5. A staged bad-format file is auto-fixed by the pre-commit hook.
6. No references to `apps/*`, `packages/*`, workspaces, or federation remain.
7. `README.md` documents bootstrap, scripts, and the `src/` layout.

## 10. Decisions (resolved)

- **Pinia:** bump to latest (`^3`). Portal's `^2.3` is not pinned.
- **Demo content:** minimal — a `HomeView` and an `AboutView` wired through
  vue-router (lazy-loaded), plus one small demo component with a test. No
  portal domain components (skills wall) carried over. Routing must be in place
  out of the box so adding a view is a one-line registry change.
- **`vite-plugin-vue-devtools`:** kept in default devDependencies.

## 11. Trade-offs vs. Federation PRD

| Dimension             | Monolithic (this)     | Module Federation            |
| --------------------- | --------------------- | ---------------------------- |
| Setup complexity      | Low                   | High                         |
| Best for              | Single deployable SPA | Multi-team / micro-frontends |
| Build outputs         | 1                     | N (shell + remotes)          |
| Shared deps           | n/a                   | Singleton-managed            |
| Time-to-first-feature | Fastest               | Slower (wiring remotes)      |

```

```
