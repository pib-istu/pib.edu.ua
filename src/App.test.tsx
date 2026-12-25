// @vitest-environment jsdom
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import App from './App'
import { ROUTES } from './routes'

const PAGES = ROUTES.map(({ pathname, view }) => {
  const root = document.createElement('div')

  root.innerHTML = renderToStaticMarkup(
    <App pathname={pathname} view={view.default} />,
  )
  return { pathname, root }
})

describe('every page', () => {
  it('has one main heading', () => {
    expect(
      PAGES.filter(({ root }) => root.querySelectorAll('h1').length !== 1).map(
        ({ pathname }) => pathname,
      ),
    ).toEqual([])
  })

  it('gives links to different photos different names', () => {
    expect(
      PAGES.filter(({ root }) => {
        const names = new Map(
          Array.from(
            root.querySelectorAll<HTMLImageElement>('a[href] > img'),
            (image) => [image.closest('a')?.href, image.alt],
          ),
        )

        return new Set(names.values()).size !== names.size
      }).map(({ pathname }) => pathname),
    ).toEqual([
      // @todo Number the photos of `FrontPhotos`, then remove
      '/',
    ])
  })

  it('links only to sections that exist', () => {
    const links = PAGES.flatMap(({ root }) =>
      Array.from(
        root.querySelectorAll('a[href^="/"][href*="#"]'),
        (link) => link.getAttribute('href') ?? '',
      ),
    )
    const sections = PAGES.flatMap(({ pathname, root }) =>
      Array.from(
        root.querySelectorAll('[id]'),
        ({ id }) => `${pathname}#${id}`,
      ),
    )

    expect(links).toContain('/pib/about#history')
    expect(
      [...new Set(links)].filter(
        (link) => !sections.includes(link.replace('/#', '#')),
      ),
    ).toEqual([])
  })
})
