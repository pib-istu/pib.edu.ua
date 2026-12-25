// @vitest-environment jsdom
import type { ComponentType } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { PathnameContext } from '../PathnameContext'
import { ROUTES } from '../routes'
import Nav from './Nav'
import navStyles from './Nav.module.scss'
import NavSide from './NavSide'
import sideStyles from './NavSide.module.scss'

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
  { name: 'Nav', Menu: Nav, activeItem: `li.${navStyles.isActive}` },
  { name: 'NavSide', Menu: NavSide, activeItem: `li.${sideStyles.isActive}` },
])('$name', ({ Menu, activeItem }) => {
  it('marks only the link of the open page as current', () => {
    const menu = renderMenu(Menu, '/pib/about')

    expect(findHrefs(menu, 'a[aria-current="page"]')).toEqual(['/pib/about'])
  })

  it('marks the open page and its section as active', () => {
    const menu = renderMenu(Menu, '/pib/about')

    expect(findHrefs(menu, `${activeItem} > a`)).toEqual(['/pib', '/pib/about'])
  })

  it('keeps the section active on pages missing from the menu', () => {
    const menu = renderMenu(Menu, '/home/news/87-news-2019-01-01')

    expect(findHrefs(menu, `${activeItem} > a`)).toEqual(['/home/news'])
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
    expect(
      findHrefs(renderMenu(Nav, '/'), `li.${navStyles.isActive} > a`),
    ).toEqual(['/'])
  })
})

describe('NavSide', () => {
  it('shows only the section of the open page', () => {
    const menu = renderMenu(NavSide, '/pib/about')

    expect(findHrefs(menu, `.${sideStyles.sectionLink}`)).toEqual(['/pib'])
  })
})
