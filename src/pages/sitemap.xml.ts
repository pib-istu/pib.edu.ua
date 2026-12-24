import type { APIRoute } from 'astro'

import { ROUTES } from '../routes'

export const GET = (() => {
  const urls = ROUTES.filter(({ path }) => path !== '404')
    .map(
      ({ path }) => `<url><loc>${path === '' ? '/' : `/${path}/`}</loc></url>`,
    )
    .join('')

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${urls}</urlset>`,
  )
}) satisfies APIRoute
