import type { FC } from 'react'

import TopBar from './TopBar'
import SiteBrand from './SiteBrand'
import Nav from './Nav'
import HomeTeaser from '../home/HomeTeaser'
import styles from './FrontHeader.module.scss'

const FrontHeader: FC = () => {
  return (
    <div className={styles.root}>
      <TopBar />
      <div className={styles.wrapper}>
        <SiteBrand />
        <Nav />
        <HomeTeaser />
      </div>
      <div className={styles.bottom} />
    </div>
  )
}

export default FrontHeader
