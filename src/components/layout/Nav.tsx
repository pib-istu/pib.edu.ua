import { use, useId } from 'react'
import type { FC } from 'react'

import { PathnameContext } from '../../PathnameContext'
import { isItemOpen, MENU } from './menu'
import type { MenuItem } from './menu'
import styles from './Nav.module.scss'

interface ItemProps {
  readonly item: MenuItem
  readonly isSection?: boolean
  readonly isMobileOnly?: boolean
}

const NavItem: FC<ItemProps> = ({ item, isSection = false, isMobileOnly }) => {
  const { title, href, target, items, hasItemsOnlyInSide } = item
  const pathname = use(PathnameContext)
  const listId = useId()
  const isParent = isItemOpen(item, pathname)
  // The desktop row highlights Home only on the home page.
  const isActive = href === '/' ? pathname === href : isParent
  // A section can share its URL with a page in the list, as can the college's course list.
  const isCurrent =
    pathname === href &&
    (!isSection || !items?.some((child) => child.href === href)) &&
    isActive
  const hasArrow = items && !hasItemsOnlyInSide
  const isLabel = href === '#'

  return (
    <li
      data-nav-section={isSection || undefined}
      className={`${isSection ? styles.section : styles.item} ${isActive ? styles.isActive : ''}`}
    >
      <a
        href={href}
        target={target}
        data-nav-link
        data-nav-parent={(isParent && !isLabel) || undefined}
        className={isSection ? styles.sectionLink : styles.itemLink}
        aria-current={isCurrent ? 'page' : undefined}
      >
        <span
          className={`${isSection ? styles.sectionTitle : styles.itemTitle} ${hasArrow ? styles.hasArrow : ''}`}
        >
          {isMobileOnly ? title.replace(/([23]) курс/g, '$1\u00a0курс') : title}
        </span>
      </a>
      {items && (
        <>
          <button
            type="button"
            className={`${styles.toggle} ${isLabel ? styles.wholeRow : ''} ${hasItemsOnlyInSide ? styles.mobileOnly : ''}`}
            data-nav-toggle
            data-nav-panel-only={hasItemsOnlyInSide}
            data-nav-parent={(isParent && isLabel) || undefined}
            aria-expanded={false}
            aria-label={`Сторінки розділу «${title}»`}
            aria-controls={listId}
          >
            {isLabel && title}
          </button>
          <div
            className={`${styles.submenu} ${hasItemsOnlyInSide ? styles.mobileOnly : ''}`}
          >
            <ul id={listId} className={styles.items}>
              {items.map((child) => (
                <NavItem
                  key={child.title}
                  item={child}
                  isMobileOnly={hasItemsOnlyInSide}
                />
              ))}
            </ul>
          </div>
        </>
      )}
    </li>
  )
}

export const Nav: FC<{ readonly id?: string }> = ({ id }) => (
  <>
    <div className={styles.backdrop} data-nav-backdrop hidden />
    <nav
      id={id}
      className={styles.root}
      aria-label="Головне меню"
      data-nav
      data-shown-without-script
      hidden
    >
      <ul className={styles.list} data-nav-list>
        {MENU.map((item) => (
          <NavItem key={item.title} item={item} isSection />
        ))}
      </ul>
      <a data-nav-call className={styles.call} href="tel:+380501557774">
        050 15-57-774
      </a>
    </nav>
  </>
)
