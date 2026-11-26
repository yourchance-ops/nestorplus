import { defineConfig, loadEnv } from 'vite'
import { fileURLToPath } from 'url'

// Transforms require('images/foo.png') and require(`images/${x}.png`)
// to '/images/foo.png' and `/images/${x}.png` so images resolve from public/
function imageRequirePlugin() {
  return {
    name: 'image-require',
    transform(code, id) {
      if (!/\.(jsx|js)$/.test(id) || id.includes('node_modules')) return null
      const transformed = code
        .replace(/require\(`images\/([^`]*)`\)/g, '`/images/$1`')
        .replace(/require\('images\/([^']*)'\)/g, "'/images/$1'")
        .replace(/require\("images\/([^"]*)"\)/g, '"/images/$1"')
      return transformed !== code ? { code: transformed } : null
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiHost = env.VITE_API_HOST || 'https://localhost:7000'

  return {
    plugins: [imageRequirePlugin()],

    // Classic JSX transform — compatible with React 16
    esbuild: {
      jsxFactory: 'React.createElement',
      jsxFragment: 'React.Fragment',
    },

    resolve: {
      alias: {
        // Resolves static: import foo from 'images/...' → public/images/...
        images: fileURLToPath(new URL('./public/images', import.meta.url)),
      },
    },

    // Shim process.env.API_HOST — empty = same-origin
    define: {
      'process.env.API_HOST': JSON.stringify(''),
    },

    build: {
      outDir: '../Yourchance.Game.API/wwwroot',
      emptyOutDir: true,
    },

    server: {
      port: 5173,
      proxy: {
        '/app/api': { target: apiHost, changeOrigin: true, secure: false },
      },
    },
  }
})
