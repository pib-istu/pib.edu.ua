import type { FC, PropsWithChildren } from 'react'

import { NavSide } from './NavSide'
import styles from './PageContent.module.scss'

/** Every page except the home page has it. `App` links to its content past the menus */
export const PageContent: FC<
  PropsWithChildren<{ readonly hasSidebar?: boolean }>
> = ({ hasSidebar = true, children }) => {
  return (
    <div className={`${styles.root} ${hasSidebar ? styles.hasSidebar : ''}`}>
      {hasSidebar && <NavSide />}
      <main id="content" className={styles.content}>
        {children}
      </main>
    </div>
  )
}
