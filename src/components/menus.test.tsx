// @vitest-environment jsdom
import type { ComponentType } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { PathnameContext } from '../PathnameContext'
import { ROUTES } from '../routes'
import Nav from './Nav'
import NavSide from './NavSide'

const renderMenu = (Menu: ComponentType, pathname: string) => {
  const root = document.createElement('div')

  root.innerHTML = renderToStaticMarkup(
    <PathnameContext value={pathname}>
      <Menu />
    </PathnameContext>,
  )
  return root
}

const findHrefs = (root: Element, selector: string) =>
  Array.from(root.querySelectorAll(selector), (link) =>
    link.getAttribute('href'),
  )

describe.each([
  { name: 'Nav', Menu: Nav },
  { name: 'NavSide', Menu: NavSide },
])('$name', ({ Menu }) => {
  it('marks only the link of the open page as current', () => {
    const menu = renderMenu(Menu, '/pib/about')

    expect(findHrefs(menu, 'a[aria-current="page"]')).toEqual(['/pib/about'])
    expect(findHrefs(menu, 'a.current')).toEqual(['/pib/about'])
  })

  it('marks the open page and its section as active', () => {
    const menu = renderMenu(Menu, '/pib/about')

    expect(findHrefs(menu, 'li.active > a')).toEqual(['/pib', '/pib/about'])
    expect(findHrefs(menu, 'a.active')).toEqual(
      expect.arrayContaining(['/pib', '/pib/about']),
    )
    expect(findHrefs(menu, 'a.active')).not.toContain('/pib/benefits')
  })

  it('keeps the section active on pages missing from the menu', () => {
    const menu = renderMenu(Menu, '/home/news/87-news-2019-01-01')

    expect(findHrefs(menu, 'li.active > a')).toEqual(['/home/news'])
    expect(findHrefs(menu, '[aria-current]')).toEqual([])
  })

  it('links only to paths of pages, otherwise links never become current', () => {
    const pathnames = ROUTES.map(({ pathname }) => pathname)
    const links = pathnames
      .flatMap((pathname) => findHrefs(renderMenu(Menu, pathname), 'a[href]'))
      // Other sites, documents and buttons
      .filter((href) => !/\/\/|^\/media\/|^#$/.test(href ?? ''))

    expect(
      [...new Set(links)].filter((href) => !pathnames.some((p) => p === href)),
    ).toEqual([
      // @todo Remove once the page exists or the link is gone
      '/contact/email',
    ])
  })
})

describe('Nav', () => {
  it('marks the home item as active only on the home page', () => {
    expect(findHrefs(renderMenu(Nav, '/'), 'li.active > a')).toEqual(['/'])
  })
})

describe('NavSide', () => {
  it('shows only the section of the open page', () => {
    const menu = renderMenu(NavSide, '/pib/about')

    expect(findHrefs(menu, '#other_menu > li > a')).toEqual(['/pib'])
  })
})
