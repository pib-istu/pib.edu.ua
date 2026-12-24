import type { FC } from 'react'

import HeaderPseudo from './HeaderPseudo'
import Header from './Header'
import Nav from './Nav'
import styles from './OtherHeader.module.scss'

const OtherHeader: FC = () => {
  return (
    <div className={styles.root}>
      <HeaderPseudo />
      <div className={styles.wrapper}>
        <Header />
        <Nav />
      </div>
    </div>
  )
}

export default OtherHeader
