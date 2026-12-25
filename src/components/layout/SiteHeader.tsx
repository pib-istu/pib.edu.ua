import { useId } from 'react'
import type { FC, ReactElement } from 'react'

import { TopBar } from './TopBar'
import { SiteBrand } from './SiteBrand'
import { MobileBar } from './MobileBar'
import { Nav } from './Nav'
import styles from './SiteHeader.module.scss'

interface Props {
  /** Makes the header taller and fills the space under the menu */
  readonly teaser?: ReactElement
}

export const SiteHeader: FC<Props> = ({ teaser }) => {
  const menuId = useId()

  return (
    <div
      className={teaser ? `${styles.root} ${styles.hasTeaser}` : styles.root}
    >
      <TopBar />
      <MobileBar menuId={menuId} />
      <div className={styles.wrapper}>
        <SiteBrand />
        <Nav id={menuId} />
        {teaser}
      </div>
    </div>
  )
}
