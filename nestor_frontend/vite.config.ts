import { fileURLToPath, URL } from 'node:url'

import { defineConfig, normalizePath, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { optimizeImages } from './vite/optimizeImages'

function externalVideoAssets(): Plugin {
  const assetPrefix = normalizePath(fileURLToPath(new URL('./src/assets/', import.meta.url)))
  const modulePrefix = '\0external-video-asset:'
  let base: URL | undefined

  return {
    name: 'external-video-assets',
    enforce: 'pre',
    configResolved(config) {
      const baseUrl = config.env.VITE_VIDEO_BASE_URL
      base = baseUrl ? new URL(`${baseUrl.replace(/\/+$/, '')}/`) : undefined
    },
    resolveId(source) {
      if (!base || !/\.(?:mp4|vtt\?url)$/.test(source)) return

      const path = normalizePath(source.replace(/\?url$/, ''))
      if (path.startsWith(assetPrefix)) {
        return `${modulePrefix}${path.slice(assetPrefix.length)}`
      }
    },
    load(id) {
      if (!base || !id.startsWith(modulePrefix)) return

      const path = id.slice(modulePrefix.length).split('/').map(encodeURIComponent).join('/')
      return `export default ${JSON.stringify(new URL(path, base).href)}`
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), vueDevTools(), externalVideoAssets(), optimizeImages()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            return id.toString().split('node_modules/')[1].split('/')[0].toString()
          }
        },
      },
    },
    chunkSizeWarningLimit: 1000, // Adjust the limit as needed
  },
})
