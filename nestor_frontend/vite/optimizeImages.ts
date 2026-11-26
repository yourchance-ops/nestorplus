import { createHash } from 'node:crypto'
import { readdir, readFile } from 'node:fs/promises'
import { join, posix, relative } from 'node:path'

import sharp from 'sharp'
import { normalizePath, type Plugin } from 'vite'

const rasterExtension = /\.(png|jpe?g)$/i

function isAnimatedPng(source: Buffer) {
  // An animated PNG declares its animation before the first image-data chunk.
  for (let offset = 8; offset + 12 <= source.length; ) {
    const chunkType = source.toString('ascii', offset + 4, offset + 8)
    if (chunkType === 'acTL') return true
    if (chunkType === 'IDAT' || chunkType === 'IEND') return false
    offset += source.readUInt32BE(offset) + 12
  }
  return false
}

export function optimizeImages(): Plugin {
  const optimized = new Map<string, { source: Buffer; hash: string }>()
  let root: string
  let assetsDir: string

  const findImage = (originalFileNames: string[]) =>
    originalFileNames.map((name) => optimized.get(name)).find((image) => image !== undefined)

  return {
    name: 'optimize-images',
    apply: 'build',
    configResolved(config) {
      root = config.root
      assetsDir = config.build.assetsDir
    },
    async buildStart() {
      optimized.clear()

      const files = await readdir(join(root, 'src', 'assets'), {
        recursive: true,
        withFileTypes: true,
      })

      await Promise.all(
        files
          .filter((file) => file.isFile() && rasterExtension.test(file.name))
          .map(async (file) => {
            const path = join(file.parentPath, file.name)
            const originalName = normalizePath(relative(root, path))
            this.addWatchFile(path)

            try {
              const original = await readFile(path)
              const isPng = /\.png$/i.test(file.name)
              if (isPng && isAnimatedPng(original)) return

              // Keep text and diagrams in PNGs sharp. The homepage background is a photo.
              const lossless = isPng && originalName !== 'src/assets/background.png'
              const source = await sharp(original)
                .autoOrient()
                .keepIccProfile()
                .webp({ lossless })
                .toBuffer()
              if (source.length >= original.length) return

              const hash = createHash('sha256').update(source).digest('hex').slice(0, 12)
              optimized.set(originalName, { source, hash })
            } catch (error) {
              this.warn(`Could not generate WebP for ${originalName}: ${String(error)}`)
            }
          }),
      )
    },
    outputOptions(options) {
      const { assetFileNames } = options
      return {
        ...options,
        assetFileNames(asset) {
          // Assign the final URL before Vite writes references in JS, Vue templates, and CSS.
          const image = findImage(asset.originalFileNames)
          if (image) return posix.join(assetsDir, `[name]-${image.hash}.webp`)

          if (typeof assetFileNames === 'function') return assetFileNames(asset)
          return assetFileNames ?? posix.join(assetsDir, '[name]-[hash][extname]')
        },
      }
    },
    generateBundle(_options, bundle) {
      for (const asset of Object.values(bundle)) {
        if (asset.type !== 'asset' || !asset.fileName.endsWith('.webp')) continue

        const image = findImage(asset.originalFileNames)
        if (image) asset.source = image.source
      }
    },
  }
}
