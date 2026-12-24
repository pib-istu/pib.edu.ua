import type { FC, PropsWithChildren } from 'react'

import NavSide from './NavSide'
import styles from './WithSidebar.module.scss'

export const WithSidebar: FC<
  PropsWithChildren<{ readonly shouldShowSidebar?: boolean }>
> = ({ shouldShowSidebar = true, children }) => {
  return (
    <>
      {shouldShowSidebar && <div className={styles.sidebar} />}
      {shouldShowSidebar && <NavSide />}
      <div
        className={`${styles.content} ${shouldShowSidebar ? styles.hasSidebar : ''}`}
      >
        {children}
      </div>
    </>
  )
}
