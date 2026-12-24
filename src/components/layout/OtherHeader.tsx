import type { FC } from 'react'

import TopBar from './TopBar'
import SiteBrand from './SiteBrand'
import Nav from './Nav'
import styles from './OtherHeader.module.scss'

const OtherHeader: FC = () => {
  return (
    <div className={styles.root}>
      <TopBar />
      <div className={styles.wrapper}>
        <SiteBrand />
        <Nav />
      </div>
    </div>
  )
}

export default OtherHeader
