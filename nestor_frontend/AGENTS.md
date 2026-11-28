# Nestor+ frontend

The main frontend is a Vue 3, Vite, and TypeScript SPA. See the [frontend README](README.md) for local setup and environment variables.

## Commands

- Run commands from `nestor_frontend/`. `npm run dev` starts Vite with `--host`.
- Use `npm exec -- eslint src` for read-only linting. `npm run lint` applies ESLint fixes, and `npm run format` formats `src/` with Prettier.
- Use `npm run build` to run `vue-tsc --build` and `vite build` in parallel. Use `npm run type-check` to run the Vue and TypeScript checks independently.
- Use local npm checks and `npm run preview` for frontend-only verification. Do not run a full Docker build for this.
- Do not create or add tests.

If local `.mp4` or `.vtt` files are missing, set `VITE_VIDEO_BASE_URL` so Vite resolves video and subtitle imports to hosted URLs. For local playback, set it in the ignored `.env.local` to a media server that serves files at the same paths relative to `src/assets/`. For a build check that does not need playback, use a placeholder URL for the current PowerShell session.

```powershell
$env:VITE_VIDEO_BASE_URL = 'https://media.example.invalid/'
npm run build
```

## Architecture

`src/main.ts` mounts the Vue app with Pinia and Vue Router. The `@` alias resolves to `src/` in `vite.config.ts` and `tsconfig.app.json`. The router uses HTML5 history, so the static host must fall back to `index.html` for client-side routes.

`src/router/index.ts` defines three route groups. `HomeView` serves the landing page and simulator previews. `MainView` wraps learning pages and public informational pages with the navbar, back button, and footer. The onboarding group handles sign-in, registration, and password recovery without a shared layout.

Set `meta.requiresAuth` on protected learning routes. The router sends signed-out visitors to `/` and signed-in users with an incomplete entry test to `IntroKviz` when required. `IntroKviz` and the profile are exempt from the entry-test redirect. Guest mode bypasses the route guard and relies on the page and service behavior for guest features. Keep page components lazy-loaded.

Content for the four literacy areas lives under `src/pages/`.

- `Health/` (Czech slug `zdravotni`, Tailwind color `health`)
- `Finance/` (`financni`, `finance`)
- `Social/` (`socialni`, `social`)
- `Digital/` (`digitalni`, `digital`)

The `NestorCategories` enum in `src/models/models.ts` maps slugs to colors; `getColor(prefix, value, slug)` builds Tailwind class strings and is the canonical way to theme by category. Do not hardcode category colors — use the helpers.

## Backend / API

- Axios uses `VITE_API_ENDPOINT` as its base URL. Set it in the ignored `.env.local` for local development.
- `src/services/auth.ts` owns sign-in, account registration, sign-out, and guest mode. Use `src/services/storage.ts` for browser storage. The shared Axios instance in `src/services/api.ts` attaches the access token and coordinates token refresh across requests that return `401`.
- The telemetry service posts to `event` for signed-in users. The router excludes password recovery pages from navigation telemetry because reset links contain credentials. `src/App.vue` records external-link clicks.

## Styling

Keep text sizes consistent with the site's established typography. Do not enlarge text solely because the site is used by seniors: users commonly adjust browser zoom or OS-level scaling, and artificially enlarged text compounds those settings and becomes too large. Support zoom and scaling without adding age-based font-size overrides.

Tailwind CSS 3 with a custom color system in `tailwind.config.ts`. Brand colors (`primary`, `health`, `digital`, `social`, `finance`, `pink`, `beige`, `green`) are **generated at config load time** via `generateShades()` using the `color` package — each palette produces 21 shades (0..2000 in steps of 100, with `500` pinned to the exact base). Adding a new brand color means adding a `generateShades(...)` entry plus extending the `safelist` regex so dynamically-constructed class names survive purge.

Dynamic class names (e.g. `bg-health-500` built from `getColor`) are kept alive by the `safelist` in `tailwind.config.ts`. If you add a new utility prefix or color, update the safelist pattern or the classes will be purged.

Global component classes (`.button`, `.button.health`, `.correct`, `.incorrect`, typography for `h1`-`h6`, `.term-grid`, `.horizontal-list`, `.box`) are defined with `@apply` in `src/assets/main.css` -> `src/assets/base.css`. Prefer these over re-deriving styles.

## Icons

Import individual icon definitions and `FontAwesomeIcon` in the component that uses them to keep icon imports tree-shakable. Models such as `AlphabetCard` accept `IconDefinition` values.

## Models

Domain models are plain classes in `src/models/models.ts` (`ArticleCategory`, `AlphabetLetterCategory`, `AlphabetCard`, `QuizQuestion`/`QuizAnswer`, `QuizPointQuestion`/`QuizPointAnswer`, `QuizResult`, `PexesoPair`/`PexesoTileDetails`, `TextDragSpan`). Quiz scenario data lives in `src/models/quizzes.ts` as exported `QuizModel` constants (IDs like `DG-SIM-01`). The Pinia store (`src/stores/main.ts`) constructs the alphabet and dictionary data at store-init time.

## Conventions

- No semicolons, single quotes, 2-space indent, printWidth 100 (see `.prettierrc.json`, `.editorconfig`). ESLint `vue/multi-word-component-names` is **off** — single-word `.vue` filenames are allowed.
- `vue-markdown-render` is registered globally as `<VueMarkdown>` in `main.ts` and configured in `src/settings.ts`. Raw HTML is enabled, so render only trusted Markdown or sanitize it before rendering.
