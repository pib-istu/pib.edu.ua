import type { FC, PropsWithChildren } from 'react'

import NavSide from './NavSide'
import styles from './WithSidebar.module.scss'

export const WithSidebar: FC<
  PropsWithChildren<{ readonly shouldShowSidebar?: boolean }>
> = ({ shouldShowSidebar = true, children }) => {
  return (
    <>
      {shouldShowSidebar && <NavSide />}
      <div
        className={`${styles.content} ${shouldShowSidebar ? styles.hasSidebar : ''}`}
      >
        {children}
      </div>
    </>
  )
}
