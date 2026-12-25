import type { FC, PropsWithChildren } from 'react'

import { NavSide } from './NavSide'
import styles from './PageContent.module.scss'

export const PageContent: FC<
  PropsWithChildren<{ readonly hasSidebar?: boolean }>
> = ({ hasSidebar = true, children }) => {
  return (
    <div className={`${styles.root} ${hasSidebar ? styles.hasSidebar : ''}`}>
      {hasSidebar && <NavSide />}
      <div className={styles.content}>{children}</div>
    </div>
  )
}
