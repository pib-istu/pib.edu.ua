import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import sharp from 'sharp'
import { build, createServer, type ViteDevServer } from 'vite'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import { photoPreviews } from './photoPreviews'

const RED = { r: 255, g: 0, b: 0 }
const BLUE = { r: 0, g: 0, b: 255 }

/** Red on the left and blue on the right as stored, red at the top when shown */
const createRotatedPhoto = () =>
  sharp({ create: { width: 600, height: 400, channels: 3, background: RED } })
    .composite([
      {
        input: {
          create: { width: 300, height: 400, channels: 3, background: BLUE },
        },
        left: 300,
        top: 0,
      },
    ])
    .withMetadata({ orientation: 6 })
    .jpeg()
    .toBuffer()

const readPreview = async (preview: Uint8Array) => {
  const { data, info } = await sharp(preview)
    .raw()
    .toBuffer({ resolveWithObject: true })
  const findColor = (x: number, y: number) => {
    const start = (y * info.width + x) * info.channels
    const [red = 0, , blue = 0] = data.subarray(start, start + 3)

    return red > blue ? 'red' : 'blue'
  }

  return {
    size: [info.width, info.height],
    top: findColor(info.width >> 1, 5),
    bottom: findColor(info.width >> 1, info.height - 5),
  }
}

describe('photoPreviews', () => {
  let root: string

  beforeEach(async () => {
    root = await mkdtemp(path.join(tmpdir(), 'pib-previews-'))
    await writeFile(
      path.join(root, 'photo (1).jpg'),
      await createRotatedPhoto(),
    )
    await writeFile(
      path.join(root, 'entry.js'),
      `export { default as preview } from './photo (1).jpg?preview'
      export { default as square } from './photo (1).jpg?square-preview'
      export { default as whole } from './photo (1).jpg?whole-preview'
      export { default as poster } from './photo (1).jpg?poster-preview'
      export { default as widePoster } from './photo (1).jpg?wide-poster-preview'`,
    )
  })

  afterEach(() => rm(root, { recursive: true }))

  const buildFiles = async () => {
    const result = await build({
      root,
      configFile: false,
      logLevel: 'error',
      plugins: [photoPreviews()],
      build: {
        write: false,
        assetsInlineLimit: 0,
        rolldownOptions: {
          input: path.join(root, 'entry.js'),
          preserveEntrySignatures: 'strict',
        },
      },
    })

    if (Array.isArray(result) || !('output' in result))
      throw new Error('Unexpected result of the build')

    return result.output
  }

  it('builds previews the way browsers rotate the original', async () => {
    const files = await buildFiles()
    const previews = files.flatMap((file) =>
      file.type === 'asset' && typeof file.source !== 'string'
        ? [{ url: encodeURI(`/${file.fileName}`), source: file.source }]
        : [],
    )
    const code = files.flatMap((file) =>
      file.type === 'chunk' ? [file.code] : [],
    )

    expect(
      await Promise.all(previews.map(({ source }) => readPreview(source))),
    ).toEqual(
      expect.arrayContaining([
        { size: [162, 140], top: 'red', bottom: 'blue' },
        { size: [121, 121], top: 'red', bottom: 'blue' },
        { size: [142, 213], top: 'red', bottom: 'blue' },
        // For screens with a double density
        { size: [324, 280], top: 'red', bottom: 'blue' },
        { size: [242, 242], top: 'red', bottom: 'blue' },
        { size: [284, 426], top: 'red', bottom: 'blue' },
        // Not wider than the original
        { size: [360, 540], top: 'red', bottom: 'blue' },
        { size: [400, 600], top: 'red', bottom: 'blue' },
      ]),
    )
    expect(previews).toHaveLength(8)

    for (const { url } of previews) expect(code.join('\n')).toContain(url)
  })

  it('gives the same files on every build', async () => {
    const [first, second] = [await buildFiles(), await buildFiles()]

    expect(second.map(({ fileName }) => fileName)).toEqual(
      first.map(({ fileName }) => fileName),
    )
  })

  it('names previews of other formats after the format of the preview', async () => {
    await writeFile(
      path.join(root, 'photo.png'),
      await sharp(await createRotatedPhoto())
        .png()
        .toBuffer(),
    )
    await writeFile(
      path.join(root, 'entry.js'),
      `export { default } from './photo.png?preview'`,
    )

    const files = await buildFiles()

    expect(files.map(({ fileName }) => path.extname(fileName))).toContain(
      '.jpg',
    )
    expect(files.map(({ fileName }) => path.extname(fileName))).not.toContain(
      '.png',
    )
  })

  it('fails on an unknown size', async () => {
    await writeFile(
      path.join(root, 'entry.js'),
      `export { default } from './photo (1).jpg?page-preview'`,
    )

    await expect(buildFiles()).rejects.toThrow(
      /Unknown preview \?page-preview of .*photo \(1\)\.jpg/,
    )
  })

  it('names the photo that is corrupt', async () => {
    await writeFile(path.join(root, 'photo (1).jpg'), 'Not a photo')

    await expect(buildFiles()).rejects.toThrow(
      /Unreadable photo .*photo \(1\)\.jpg/,
    )
  })

  describe('in development', () => {
    const PHOTO = '100% (1).jpg'
    let server: ViteDevServer
    let images: Record<string, { src: string }>
    let url: URL

    beforeEach(async () => {
      await writeFile(path.join(root, PHOTO), await createRotatedPhoto())
      await writeFile(
        path.join(root, 'entry.js'),
        `export { default as preview } from './${PHOTO}?preview'
        export { default as whole } from './${PHOTO}?whole-preview'
        export { default as poster } from './${PHOTO}?poster-preview'`,
      )
      server = await createServer({
        root,
        configFile: false,
        logLevel: 'error',
        plugins: [photoPreviews()],
        server: { port: 0, ws: false, watch: null },
      })
      await server.listen()

      images = await server.ssrLoadModule('/entry.js')
      url = new URL(images['preview']?.src ?? '', server.resolvedUrls?.local[0])
    })

    afterEach(() => server.close())

    it.each(['', '?t=1'])(
      'creates a preview on request with "%s"',
      async (query) => {
        const response = await fetch(`${url.href}${query}`)

        expect(response.headers.get('Content-Type')).toBe('image/jpeg')
        expect(await readPreview(await response.bytes())).toEqual({
          size: [162, 140],
          top: 'red',
          bottom: 'blue',
        })
      },
    )

    it('describes the files and the size in the page', () => {
      const findUrl = (kind: string, descriptor: string) =>
        `/@photo-previews/${kind}/${descriptor}/${encodeURI(PHOTO)}`

      expect(images['preview']).toEqual({
        src: findUrl('preview', '1x'),
        srcSet: `${findUrl('preview', '1x')} 1x, ${findUrl('preview', '2x')} 2x`,
        width: 162,
        height: 140,
      })
      expect(images['whole']).toMatchObject({ width: 142, height: 213 })
      // Not wider than the original
      expect(images['poster']).toEqual({
        src: findUrl('poster-preview', '400w'),
        srcSet: `${findUrl('poster-preview', '360w')} 360w, ${findUrl('poster-preview', '400w')} 400w`,
        width: 400,
        height: 600,
      })
    })

    it('makes wider posters only for desktop', async () => {
      await writeFile(
        path.join(root, 'wide.png'),
        await sharp({
          create: { width: 1600, height: 900, channels: 3, background: RED },
        })
          .png()
          .toBuffer(),
      )
      await writeFile(
        path.join(root, 'wide.js'),
        `export { default as poster } from './wide.png?poster-preview'
        export { default as widePoster } from './wide.png?wide-poster-preview'`,
      )

      expect(await server.ssrLoadModule('/wide.js')).toMatchObject({
        poster: { width: 1080 },
        widePoster: { width: 1546 },
      })
    })

    it('has no preview of a removed photo', async () => {
      expect((await fetch(url)).status).toBe(200)

      await rm(path.join(root, PHOTO))

      expect((await fetch(url)).status).toBe(404)
    })
  })
})
