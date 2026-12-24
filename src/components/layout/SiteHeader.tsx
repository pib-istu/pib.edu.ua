import type { FC, ReactElement } from 'react'

import { TopBar } from './TopBar'
import { SiteBrand } from './SiteBrand'
import { Nav } from './Nav'
import styles from './SiteHeader.module.scss'

interface Props {
  /** Makes the header taller and fills the space under the menu */
  readonly teaser?: ReactElement
}

export const SiteHeader: FC<Props> = ({ teaser }) => {
  return (
    <div
      className={teaser ? `${styles.root} ${styles.hasTeaser}` : styles.root}
    >
      <TopBar />
      <div className={styles.wrapper}>
        <SiteBrand />
        <Nav />
        {teaser}
      </div>
      {teaser && <div className={styles.bottom} />}
    </div>
  )
}
