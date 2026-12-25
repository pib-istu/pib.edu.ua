// @vitest-environment jsdom
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { App } from './App'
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

  it('starts with a link to its content', () => {
    expect(
      PAGES.filter(({ root }) => {
        const href = root.querySelector('a')?.getAttribute('href')

        return !href?.startsWith('#') || !root.querySelector(`${href} h1`)
      }).map(({ pathname }) => pathname),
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
    ).toEqual([])
  })
})
