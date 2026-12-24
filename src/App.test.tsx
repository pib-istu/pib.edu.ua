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
})
