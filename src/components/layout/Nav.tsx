import { use } from 'react'
import type { FC, ReactNode } from 'react'

import { PathnameContext } from '../../PathnameContext'
import { isItemOpen, MENU } from './menu'
import type { MenuItem, MenuSection } from './menu'
import styles from './Nav.module.scss'

interface NavLinkProps {
  readonly item: Pick<MenuItem, 'href' | 'target'>
  readonly className: string | undefined
  readonly children: ReactNode
}

const NavLink: FC<NavLinkProps> = ({
  item: { href, target },
  className,
  children,
}) => (
  <a
    href={href}
    target={target}
    className={className}
    aria-current={use(PathnameContext) === href ? 'page' : undefined}
  >
    {children}
  </a>
)

const Submenu: FC<{ readonly items: readonly MenuItem[] }> = ({ items }) => (
  <div className={styles.submenu}>
    <ul className={styles.items}>
      {items.map((item) => (
        <NavItem key={item.title} item={item} />
      ))}
    </ul>
  </div>
)

/** Item of a submenu */
const NavItem: FC<{ readonly item: MenuItem }> = ({ item }) => {
  const { title, hasItemsOnlyInSide = false } = item
  const items = hasItemsOnlyInSide ? undefined : item.items
  const isOpen = isItemOpen(item, use(PathnameContext))

  return (
    <li
      className={`${styles.item} ${isOpen ? styles.isActive : ''} ${items ? styles.hasArrow : ''}`}
    >
      <NavLink item={item} className={styles.itemLink}>
        <span className={styles.itemTitle}>{title}</span>
      </NavLink>
      {items && <Submenu items={items} />}
    </li>
  )
}

/** Item of the menu bar */
const NavSection: FC<{ readonly item: MenuSection }> = ({ item }) => {
  const { title, href, items } = item
  const pathname = use(PathnameContext)
  // The home page isn't a parent of other pages here, although `NavSide` groups some of them under it
  const isOpen = href === '/' ? pathname === href : isItemOpen(item, pathname)

  return (
    <li className={`${styles.section} ${isOpen ? styles.isActive : ''}`}>
      <NavLink item={item} className={styles.sectionLink}>
        <span
          className={`${styles.sectionTitle} ${items ? styles.hasArrow : ''}`}
        >
          {title}
        </span>
      </NavLink>
      {items && <Submenu items={items} />}
    </li>
  )
}

export const Nav: FC = () => (
  <nav className={styles.root} aria-label="Головне меню">
    <ul className={styles.list}>
      {MENU.map((item) => (
        <NavSection key={item.title} item={item} />
      ))}
    </ul>
  </nav>
)
