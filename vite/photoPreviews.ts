import { existsSync } from 'node:fs'
import { parse, relative } from 'node:path'
import sharp from 'sharp'
import type { ResizeOptions } from 'sharp'
import type { Plugin } from 'vite'

/** In pixels of the page, by the query of the import. Screens with more pixels get files twice as large */
const SIZES = {
  /** Photo of an album */
  preview: { width: 162, height: 140, fit: 'cover' },
  /** Cover of an album and photo on the home page */
  'square-preview': { width: 121, height: 121, fit: 'cover' },
  /** Photo or scan that loses its meaning when cropped. Fits into this size and keeps its proportions */
  'whole-preview': { width: 162, height: 213, fit: 'inside' },
} as const

const DENSITIES = [1, 2]

/** Widths of a picture that is as wide as its place on the page. Isn't cropped, and browsers choose a file by its width */
const POSTER_WIDTHS = {
  /** Phones would choose a wider file, but it adds more to the page than visitors can see */
  'poster-preview': [360, 720, 1080],
  /** For desktop. The last one is the widest slide of the home page, 773px, on a screen with a double density */
  'wide-poster-preview': [720, 1080, 1546],
} as const

const KINDS = [...Object.keys(SIZES), ...Object.keys(POSTER_WIDTHS)]

/** Also matches unknown sizes, for which Vite would silently give the original */
const IMPORT_REGEX = /^(?<file>[^?]+)\?(?<kind>[\w-]*preview[\w-]*)$/

/** One of the files that `srcSet` offers */
interface Preview {
  readonly file: string
  /** Density or width, as in `srcSet` */
  readonly descriptor: string
  readonly resize: ResizeOptions
  readonly format: 'jpeg' | 'webp'
}

const isSize = (kind: string): kind is keyof typeof SIZES => kind in SIZES
const isPoster = (kind: string): kind is keyof typeof POSTER_WIDTHS =>
  kind in POSTER_WIDTHS

const createPreview = ({ file, resize, format }: Preview) => {
  const image = sharp(file)
    // Browsers apply the rotation stored in the original too
    .autoOrient()
    .resize(resize)

  return format === 'webp'
    ? // Without `smartSubsample`, small coloured text gets blurred edges
      image.webp({ quality: 80, smartSubsample: true })
    : image.jpeg({ quality: 80 })
}

const readSize = async (file: string) =>
  (await sharp(file).metadata()).autoOrient

/** Files of a preview and the size in the page, which keeps its place until the file loads */
const findPreviews = async (
  file: string,
  kind: keyof typeof SIZES | keyof typeof POSTER_WIDTHS,
) => {
  const original = await readSize(file)

  if (isPoster(kind)) {
    const widths = new Set(
      POSTER_WIDTHS[kind].map((width) => Math.min(width, original.width)),
    )
    const width = Math.max(...widths)

    return {
      width,
      height: Math.round((original.height * width) / original.width),
      previews: Array.from(widths, (fileWidth): Preview => ({
        file,
        descriptor: `${fileWidth}w`,
        resize: { width: fileWidth },
        format: 'webp',
      })),
    }
  }

  const { width, height, fit } = SIZES[kind]
  const scale = Math.min(width / original.width, height / original.height)

  return {
    ...(fit === 'cover'
      ? { width, height }
      : {
          width: Math.round(original.width * scale),
          height: Math.round(original.height * scale),
        }),
    previews: DENSITIES.map((density): Preview => ({
      file,
      descriptor: `${density}x`,
      resize: { width: width * density, height: height * density, fit },
      format: 'jpeg',
    })),
  }
}

/**
 * Makes small copies of photos: `import preview from './photo.jpg?preview'` gives attributes of an `<img>`
 * that shows one, `PreviewImage`.
 *
 * Astro's own `getImage` works only while Astro renders a page, so neither modules
 * of views nor Storybook could use it.
 */
export const photoPreviews = (): Plugin => {
  /** Previews that the development server creates when a browser asks for them */
  const servedPreviews = new Map<string, Preview>()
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
        const { file, kind } = IMPORT_REGEX.exec(id)?.groups ?? {}

        if (!file || !kind) return

        if (!isSize(kind) && !isPoster(kind))
          throw new Error(
            `Unknown preview ?${kind} of ${file}. Known ones: ${KINDS.join(', ')}`,
          )

        const path = relative(root, file)

        const createUrlCode = async (preview: Preview) => {
          if (isBuild) {
            const reference = this.emitFile({
              type: 'asset',
              name: `${parse(file).name}.${preview.format === 'webp' ? 'webp' : 'jpg'}`,
              originalFileName: `${path}?${kind}&${preview.descriptor}`,
              source: await createPreview(preview).toBuffer(),
            })

            return `import.meta.ROLLUP_FILE_URL_${reference}`
          }

          const url = encodeURI(
            `${base}@photo-previews/${kind}/${preview.descriptor}/${path}`,
          )

          servedPreviews.set(url, preview)

          return JSON.stringify(url)
        }

        try {
          const { width, height, previews } = await findPreviews(file, kind)
          const files = await Promise.all(
            previews.map(async (preview) => ({
              url: await createUrlCode(preview),
              descriptor: preview.descriptor,
            })),
          )
          // The file whose size is the size in the page
          const main = isPoster(kind) ? files.at(-1) : files[0]

          return `export default {
            src: ${main?.url},
            srcSet: [${files.map(({ url, descriptor }) => `${url} + ' ${descriptor}'`).join(', ')}].join(', '),
            width: ${width},
            height: ${height},
          }`
        } catch (error) {
          throw new Error(`Unreadable photo ${file}: ${String(error)}`, {
            cause: error,
          })
        }
      },
    },

    configureServer({ middlewares }) {
      middlewares.use((request, response, next) => {
        const [url = ''] = request.url?.split('?') ?? []
        const preview = servedPreviews.get(url)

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
          .toBuffer()
          .then((data) =>
            response
              .setHeader('Content-Type', `image/${preview.format}`)
              .end(data),
          )
          .catch((error: unknown) => {
            console.error('Failed to create a preview', error)
            response.writeHead(500).end()
          })
      })
    },
  }
}
