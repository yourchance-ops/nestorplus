/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_ENDPOINT?: string
  readonly VITE_GAME_URL?: string
  readonly VITE_FORUM_URL?: string
  readonly VITE_EXPERT_QUESTION_RECAPTCHA_SITE_KEY?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
