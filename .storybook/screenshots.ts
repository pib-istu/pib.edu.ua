// Captures every story after it finishes. Only `npm run screenshots:*` load this file
import { afterEach, expect } from 'vitest'
import { page } from 'vitest/browser'

const VIEWPORTS = {
  desktop: 1440,
  // Pages have no viewport tag, so phones lay them out at this width and zoom out
  phone: 980,
}

/** The home page refers to this background, but the site doesn't have it */
const MISSING_IMAGE = 'front_main_promo_slot2.jpg'

/** Stories replace it to answer requests of components */
const nativeFetch = window.fetch.bind(window)

/** Chromium draws a JPEG a bit differently when it starts before the whole file is there */
const convertToPng = (bitmap: ImageBitmap) => {
  const canvas = document.createElement('canvas')

  canvas.width = bitmap.width
  canvas.height = bitmap.height
  canvas.getContext('2d')?.drawImage(bitmap, 0, 0)
  return canvas.toDataURL()
}

/** Returns a URL that always looks the same */
const loadImage = async (url: string) => {
  try {
    const response = await nativeFetch(url)
    const blob = await response.blob()

    if (blob.type !== 'image/svg+xml')
      return convertToPng(await createImageBitmap(blob))

    // Stays SVG, because as a PNG it would be blurry in other sizes
    const image = new Image()

    image.src = url
    await image.decode()
    return url
  } catch (error) {
    throw new Error(`Broken image ${url}`, { cause: error })
  }
}

const findBackgroundUrls = () =>
  Array.from(document.querySelectorAll('*')).flatMap((element) =>
    [undefined, '::before', '::after'].flatMap((pseudo) => {
      const { backgroundImage, listStyleImage } = getComputedStyle(
        element,
        pseudo,
      )

      return Array.from(
        `${backgroundImage} ${listStyleImage}`.matchAll(/url\("(.+?)"\)/g),
        ([, url = '']) => url,
      )
    }),
  )

/** Without it, an image that doesn't load could be missing in both screenshots */
const waitForImages = async () => {
  const backgroundUrls = new Set(findBackgroundUrls())

  await Promise.all([
    ...Array.from(backgroundUrls)
      .filter((url) => !url.endsWith(MISSING_IMAGE))
      .map(loadImage),
    ...Array.from(document.images, async (image, index) => {
      const url = await loadImage(image.src)

      // Every element needs its own URL. When a photo is on the page in two sizes,
      // Chromium sometimes shrinks it from the other size, and it looks a bit different
      image.src = `${url}#${index}`
      await image.decode()
    }),
  ])
}

/** Sliders would go on to the next slide between two screenshots */
const stopTimers = () => {
  const lastId = Number(setTimeout(() => {}))

  for (let id = 1; id <= lastId; id++) clearInterval(id)
}

afterEach(async ({ task }) => {
  if (task.result?.state === 'fail') return

  stopTimers()
  await waitForImages()

  const { file } = task
  const root = file.filepath.slice(0, -file.name.length)
  const story = task.name.replaceAll(' ', '-')

  for (const [viewport, width] of Object.entries(VIEWPORTS)) {
    await page.viewport(width, 900)
    await document.fonts.ready

    const { scrollWidth, scrollHeight } = document.documentElement

    await page.viewport(width, Math.max(900, scrollHeight))
    window.scrollTo(0, 0)
    await expect(document.documentElement).toMatchScreenshot(
      `${story}-${viewport}`,
      { timeout: 30_000 },
    )

    // Content wider than the page is cut off in the screenshot, but phones zoom out to show all of it
    await expect(`Page width: ${scrollWidth}px\n`).toMatchFileSnapshot(
      `${root}.screenshots/reference/${file.name}/${story}-${viewport}.txt`,
    )
  }
}, 120_000)
