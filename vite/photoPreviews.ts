import { basename, relative } from 'node:path'
import sharp from 'sharp'
import type { Plugin } from 'vite'

/** In pixels, by the query of the import */
const SIZES = {
  /** Photo of an album */
  preview: { width: 162, height: 140 },
  /** Cover of an album and photo on the home page */
  'square-preview': { width: 121, height: 121 },
}

const IMPORT_REGEX = /^(?<file>[^?]+)\?(?<size>preview|square-preview)$/

const createPreview = (file: string, size: keyof typeof SIZES) =>
  sharp(file)
    // Browsers apply the rotation stored in the original too
    .autoOrient()
    .resize({ ...SIZES[size], fit: 'cover' })
    .jpeg({ quality: 80 })
    .toBuffer()

/**
 * Makes small copies of photos: `import preview from './photo.jpg?preview'` gives the URL of one.
 *
 * Astro's own `getImage` works only while Astro renders a page, so neither modules
 * of views nor Storybook could use it.
 */
export const photoPreviews = (): Plugin => {
  /** Previews that the development server creates when a browser asks for them */
  const previews = new Map<string, () => Promise<Buffer>>()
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

        if (!file || (size !== 'preview' && size !== 'square-preview')) return

        const path = relative(root, file)

        if (isBuild) {
          const reference = this.emitFile({
            type: 'asset',
            name: basename(file),
            originalFileName: `${path}?${size}`,
            source: await createPreview(file, size),
          })

          // Vite replaces it with the final URL, as in its own modules of assets
          return `export default "__VITE_ASSET__${reference}__"`
        }

        const url = encodeURI(`${base}@photo-previews/${size}/${path}`)

        previews.set(url, () => createPreview(file, size))
        return `export default ${JSON.stringify(url)}`
      },
    },

    configureServer({ middlewares }) {
      middlewares.use((request, response, next) => {
        const create = previews.get(request.url ?? '')

        if (!create) {
          next()
          return
        }

        response.setHeader('Cache-Control', 'no-cache')
        create()
          .then((preview) =>
            response.setHeader('Content-Type', 'image/jpeg').end(preview),
          )
          .catch((error: unknown) => {
            console.error('Failed to create a preview', error)
            response.writeHead(500).end()
          })
      })
    },
  }
}
