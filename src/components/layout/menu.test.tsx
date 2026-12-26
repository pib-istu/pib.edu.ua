// @vitest-environment jsdom
import type { ComponentType } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { PathnameContext } from '../../PathnameContext'
import { ROUTES } from '../../routes'
import { App } from '../../App'
import { isItemOpen, MENU } from './menu'
import { Nav } from './Nav'
import navStyles from './Nav.module.scss'
import { NavSide } from './NavSide'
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

  it('keeps the parent active on pages missing from the menu', () => {
    const menu = renderMenu(Menu, '/home/news/87-news-2019-01-01')

    expect(findHrefs(menu, `${activeItem} > a`)).toEqual(['/home/news'])
    expect(findHrefs(menu, '[aria-current]')).toEqual([])
  })

  it('links only to paths of pages, otherwise links never become current', () => {
    const pathnames = ROUTES.map(({ pathname }) => pathname)
    const links = pathnames
      .flatMap((pathname) => findHrefs(renderMenu(Menu, pathname), 'a[href]'))
      // Other sites, documents, buttons and sections of pages
      .filter((href) => !/\/\/|^\/media\/|#|^tel:/.test(href ?? ''))

    expect(
      [...new Set(links)].filter((href) => !pathnames.some((p) => p === href)),
    ).toEqual([])
  })
})

describe('Nav', () => {
  const findActive = (pathname: string) =>
    findHrefs(renderMenu(Nav, pathname), `li.${navStyles.isActive} > a`)

  it('marks the open page and its section as active', () => {
    expect(findActive('/pib/about')).toEqual(['/pib', '/pib/about'])
  })

  it('marks the home item as active only on the home page', () => {
    expect(findActive('/')).toEqual(['/'])
    expect(findActive('/home/reviews')).toEqual(['/home/reviews'])
  })

  it('gives each menu and disclosure a unique id on the page', () => {
    const page = document.createElement('div')

    page.innerHTML = renderToStaticMarkup(
      <App pathname="/" view={() => null} />,
    )
    const ids = Array.from(
      page.querySelectorAll('[id]'),
      (element) => element.id,
    )

    expect(new Set(ids).size).toBe(ids.length)
    for (const button of page.querySelectorAll('button[aria-controls]')) {
      expect(ids).toContain(button.getAttribute('aria-controls'))
    }
  })

  it.each(['/business-college/about', '/entrant/courses'])(
    'marks a single page when several links lead to %s',
    (pathname) => {
      const menu = renderMenu(Nav, pathname)

      expect(findHrefs(menu, '[aria-current="page"]')).toEqual([pathname])
    },
  )

  it('includes admission documents from both side menus', () => {
    const hrefs = findHrefs(renderMenu(Nav, '/'), 'a')

    for (const section of MENU) {
      for (const item of section.items ?? []) {
        if (item.hasItemsOnlyInSide) {
          for (const child of item.items ?? [])
            expect(hrefs).toContain(child.href)
        }
      }
    }
  })
})

describe('NavSide', () => {
  it('shows only pages of the open section', () => {
    expect(findHrefs(renderMenu(NavSide, '/home/news'), 'a')).toEqual([
      '/home/news',
      '/home/events',
      '/home/reviews',
    ])
  })

  it('opens the submenu of the open page and keeps others closed', () => {
    const menu = renderMenu(
      NavSide,
      '/business-college/courses/course-college-it',
    )

    // The parent links to another page than the one its items are under
    expect(findHrefs(menu, `li.${sideStyles.isActive} > a`)).toEqual([
      '/business-college/about',
      '/business-college/courses/course-college-it',
    ])
    expect(findHrefs(menu, `.${sideStyles.submenu}`)).toHaveLength(1)
  })
})

describe('isItemOpen', () => {
  it.each([
    { pathname: '/pib', isOpen: true },
    { pathname: '/pib/about', isOpen: true },
    { pathname: '/pib-archive', isOpen: false },
    { pathname: '/', isOpen: false },
  ])('is $isOpen for /pib on $pathname', ({ pathname, isOpen }) => {
    expect(isItemOpen({ title: 'ПІБ МНТУ', href: '/pib' }, pathname)).toBe(
      isOpen,
    )
  })
})
