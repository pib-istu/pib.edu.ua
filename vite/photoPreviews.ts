import { existsSync } from 'node:fs'
import { parse, relative } from 'node:path'
import sharp from 'sharp'
import type { Plugin } from 'vite'

/** In pixels, by the query of the import */
const SIZES = {
  /** Photo of an album */
  preview: { width: 162, height: 140, fit: 'cover' },
  /** Cover of an album and photo on the home page */
  'square-preview': { width: 121, height: 121, fit: 'cover' },
  /** Photo or scan that loses its meaning when cropped. Fits into this size and keeps its proportions */
  'whole-preview': { width: 162, height: 213, fit: 'inside' },
} as const

/** Also matches unknown sizes, for which Vite would silently give the original */
const IMPORT_REGEX = /^(?<file>[^?]+)\?(?<size>[\w-]*preview[\w-]*)$/

interface Preview {
  readonly file: string
  readonly size: keyof typeof SIZES
}

const isSize = (size: string | undefined): size is Preview['size'] =>
  size !== undefined && size in SIZES

const createPreview = ({ file, size }: Preview) =>
  sharp(file)
    // Browsers apply the rotation stored in the original too
    .autoOrient()
    .resize(SIZES[size])
    .jpeg({ quality: 80 })
    .toBuffer()
    .catch((error: unknown) => {
      throw new Error(`Unreadable photo ${file}: ${String(error)}`, {
        cause: error,
      })
    })

/**
 * Makes small copies of photos: `import preview from './photo.jpg?preview'` gives the URL of one.
 *
 * Astro's own `getImage` works only while Astro renders a page, so neither modules
 * of views nor Storybook could use it.
 */
export const photoPreviews = (): Plugin => {
  /** Previews that the development server creates when a browser asks for them */
  const previews = new Map<string, Preview>()
  let isBuild = false
  let root = ''
  let base = ''

  return {
    name: 'pib:photo-previews',
    // Otherwise Vite gives the URL of the original
    enforce: 'pre',

    configResolved(config) {
      isBuild = config.command === 'build'
      root = config.root
      base = config.base
    },

    load: {
      filter: { id: IMPORT_REGEX },
      async handler(id) {
        const { file, size } = IMPORT_REGEX.exec(id)?.groups ?? {}

        if (!file) return

        if (!isSize(size))
          throw new Error(
            `Unknown preview ?${size} of ${file}. Known ones: ${Object.keys(SIZES).join(', ')}`,
          )

        const path = relative(root, file)

        if (isBuild) {
          const reference = this.emitFile({
            type: 'asset',
            name: `${parse(file).name}.jpg`,
            originalFileName: `${path}?${size}`,
            source: await createPreview({ file, size }),
          })

          return `export default import.meta.ROLLUP_FILE_URL_${reference}`
        }

        const url = encodeURI(`${base}@photo-previews/${size}/${path}`)

        previews.set(url, { file, size })
        return `export default ${JSON.stringify(url)}`
      },
    },

    configureServer({ middlewares }) {
      middlewares.use((request, response, next) => {
        const [url = ''] = request.url?.split('?') ?? []
        const preview = previews.get(url)

        if (!preview) {
          next()
          return
        }

        if (!existsSync(preview.file)) {
          response.writeHead(404).end()
          return
        }

        response.setHeader('Cache-Control', 'no-cache')
        createPreview(preview)
          .then((data) =>
            response.setHeader('Content-Type', 'image/jpeg').end(data),
          )
          .catch((error: unknown) => {
            console.error('Failed to create a preview', error)
            response.writeHead(500).end()
          })
      })
    },
  }
}
