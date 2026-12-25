import { use } from 'react'
import type { FC } from 'react'

import { PathnameContext } from '../../PathnameContext'
import { isItemOpen, MENU } from './menu'
import type { MenuItem } from './menu'
import styles from './NavSide.module.scss'

const NavItem: FC<{ readonly item: MenuItem }> = ({ item }) => {
  const { title, href, target, items } = item
  const pathname = use(PathnameContext)
  const isOpen = isItemOpen(item, pathname)

  return (
    <li className={isOpen ? styles.isActive : undefined}>
      <a
        href={href}
        target={target}
        className={styles.link}
        aria-current={pathname === href ? 'page' : undefined}
      >
        {title}
      </a>
      {isOpen && items && (
        <ul className={styles.submenu}>
          {items.map((child) => (
            <NavItem key={child.title} item={child} />
          ))}
        </ul>
      )}
    </li>
  )
}

/** Pages of the open section */
export const NavSide: FC = () => {
  const pathname = use(PathnameContext)
  const section = MENU.find((item) => isItemOpen(item, pathname))

  return (
    <div className={styles.root}>
      <ul className={styles.menu}>
        {section?.items?.map((item) => (
          <NavItem key={item.title} item={item} />
        ))}
      </ul>
    </div>
  )
}
