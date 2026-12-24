import type { FC, ReactNode } from 'react'

import { TopBar } from './TopBar'
import { SiteBrand } from './SiteBrand'
import { Nav } from './Nav'
import styles from './SiteHeader.module.scss'

interface Props {
  /** Makes the header taller and fills the space under the menu */
  readonly teaser?: ReactNode
}

export const SiteHeader: FC<Props> = ({ teaser }) => {
  const hasTeaser = teaser !== undefined

  return (
    <div className={`${styles.root} ${hasTeaser ? styles.hasTeaser : ''}`}>
      <TopBar />
      <div className={styles.wrapper}>
        <SiteBrand />
        <Nav />
        {teaser}
      </div>
      {hasTeaser && <div className={styles.bottom} />}
    </div>
  )
}
