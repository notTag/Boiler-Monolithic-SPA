# WebStackBoiler — Monolithic SPA

A reusable single-application SPA starter: **Vue 3.5 · Vite 6 · Tailwind 4 ·
Pinia · vue-router · TypeScript (strict) · Vitest**. One app, no workspaces, no
module federation — clone it and start building features in minutes.

## Quick start

```bash
bun install
bun dev          # http://localhost:5173 with HMR
```

> Prefers Bun; `npm install && npm run dev` works as a fallback.

## Scripts

| Script                  | What it does                                               |
| ----------------------- | ---------------------------------------------------------- |
| `bun dev`               | Vite dev server with HMR                                   |
| `bun run build`         | Type-check (`vue-tsc -b`) then production build to `dist/` |
| `bun preview`           | Serve the production build locally                         |
| `bun run typecheck`     | `vue-tsc --noEmit` strict type check                       |
| `bun lint`              | ESLint (flat config) over the repo                         |
| `bun run format`        | Prettier write (Tailwind class sorting included)           |
| `bun test`              | Run the Vitest suite once                                  |
| `bun run test:watch`    | Vitest in watch mode                                       |
| `bun run test:coverage` | Vitest with v8 coverage report                             |
| `bun run audit:bundle`  | Build with `rollup-plugin-visualizer` → `dist/stats.html`  |

## Project layout

```
src/
├── main.ts                 # createApp → pinia → router → mount
├── App.vue                 # mounts layout, initialises useTheme()
├── assets/main.css         # Tailwind entry + @theme tokens
├── layouts/AppLayout.vue   # header/nav/footer shell + <router-view>
├── components/             # presentational components (+ __tests__)
├── composables/            # useTheme, useIntersectionObserver (+ __tests__)
├── config/features.ts      # typed feature flags (+ __tests__)
├── stores/                 # Pinia stores (+ __tests__)
├── types/                  # shared types
├── views/                  # route-level pages (lazy-loaded)
└── router/index.ts         # routes registry
```

The `@/*` alias maps to `./src/*`.

## Conventions

- **Add a view:** create `src/views/MyView.vue`, then add one entry to
  `src/router/index.ts` (lazy `() => import('@/views/MyView.vue')`).
- **Theming:** `useTheme()` toggles/persists light/dark; the no-flash guard in
  `index.html` applies the stored theme before first paint. Tokens live in
  `src/assets/main.css` under `@theme` — no external theme package.
- **Feature flags:** flip booleans in `src/config/features.ts`; read via
  `features.<name>` or `isEnabled('<name>')`.
- **Version:** `__APP_VERSION__` and `<meta name="app-version">` are injected
  from `package.json` at build time.
- **Pre-commit:** husky + lint-staged run `eslint --fix` + `prettier` on staged
  `*.{ts,vue}` and `prettier` on `*.{css,json,md}`.

## License

Private boilerplate.
