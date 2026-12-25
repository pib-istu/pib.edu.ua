import { defineMiddleware } from 'astro:middleware'

const REACT_IMAGE_PRELOAD = /<link rel="preload" as="image"[^>]*>/g

/**
 * React 19 adds a preload link for every `<img>` it renders and has no option to turn that off.
 * Gallery pages have hundreds of images, which would then compete with styles and scripts.
 */
export const onRequest = defineMiddleware(async (_context, next) => {
  const response = await next()

  if (!response.headers.get('content-type')?.startsWith('text/html'))
    return response

  const html = await response.text()

  return new Response(html.replace(REACT_IMAGE_PRELOAD, ''), response)
})
