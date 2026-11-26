# Nestor+ frontend

This Vue 3, TypeScript, and Vite app provides the main learning site, including articles, quizzes, simulators, and user profiles. It calls the [backend API](../nestor_backend/README.md) for account and activity data and links to the separately deployed game and forum.

## Run locally

Use Node.js 22.12 or later in the 22.x series, or Node.js 24, with npm 10 or later. Install Git LFS and run `git lfs pull` from the repository root if the media files in your checkout are LFS pointers.

From `nestor_frontend/`, create the ignored `.env.local` file. Set the API URL to the instance you want to use. The local backend listens on port `5018`.

```dotenv
VITE_API_ENDPOINT=http://localhost:5018/
```

The frontend imports video paths under `src/assets/`. Supply those `.mp4` files locally or set `VITE_VIDEO_BASE_URL` to a media server that exposes the same paths relative to `src/assets/`. The hosted URL option lets Vite resolve the video imports without local `.mp4` files.

```sh
npm ci
npm run dev
```

Open `http://localhost:5173/`. Guest mode supports browsing and activities that do not require a backend account. Run the backend for registration, sign-in, or saved progress.

## Build and verify

Use normal PNG and JPEG imports or CSS `url()` references for images in `src/assets/`. The production build converts emitted images to WebP when the output is smaller. Put downloads and app icons that need stable URLs or specific formats in `public/`.

| Command | Purpose |
| --- | --- |
| `npm run build` | Runs the TypeScript check and builds the static site into `dist/`. |
| `npm run type-check` | Checks the Vue and TypeScript projects with `vue-tsc --build`. |
| `npm exec -- eslint src` | Checks lint rules without modifying files. `npm run lint` also applies fixes. |
| `npm run preview` | Serves the production build locally for browser checks. |

## Deployment configuration

Vite reads these settings when it builds the app. Values are public in the browser bundle.

| Variable | Purpose |
| --- | --- |
| `VITE_API_ENDPOINT` | Backend base URL, including any reverse proxy path prefix. |
| `VITE_GAME_URL` | Link to the standalone minigame. Defaults to the public Nestor+ game. |
| `VITE_FORUM_URL` | Link to the forum. Defaults to the public Nestor+ forum. |
| `VITE_VIDEO_BASE_URL` | Base URL for externally hosted videos. |
| `VITE_EXPERT_QUESTION_RECAPTCHA_SITE_KEY` | Public reCAPTCHA Enterprise site key for the expert question form. |

Serve `dist/` from a static host that falls back to `index.html` for client-side routes. See [the Firebase Hosting configuration](firebase.json) and [the Google Cloud runbook](../docs/deployment/google-cloud.md).
