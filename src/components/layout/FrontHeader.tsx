import type { FC } from 'react'

import HeaderPseudo from './HeaderPseudo'
import Header from './Header'
import Nav from './Nav'
import FrontTeaser from '../home/FrontTeaser'
import styles from './FrontHeader.module.scss'

const FrontHeader: FC = () => {
  return (
    <div className={styles.root}>
      <HeaderPseudo />
      <div className={styles.wrapper}>
        <Header />
        <Nav />
        <FrontTeaser />
      </div>
      <div className={styles.bottom} />
    </div>
  )
}

export default FrontHeader
