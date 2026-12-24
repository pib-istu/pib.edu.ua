import type { FC, PropsWithChildren } from 'react'

import { NavSide } from './NavSide'
import styles from './PageContent.module.scss'

export const PageContent: FC<
  PropsWithChildren<{ readonly hasSidebar?: boolean }>
> = ({ hasSidebar = true, children }) => {
  return (
    <>
      {hasSidebar && <NavSide />}
      <div
        className={`${styles.content} ${hasSidebar ? styles.hasSidebar : ''}`}
      >
        {children}
      </div>
    </>
  )
}
