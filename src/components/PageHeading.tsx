import type { FC, PropsWithChildren } from 'react'

import styles from './PageHeading.module.scss'

export const PageHeading: FC<PropsWithChildren> = ({ children }) => (
  <div id="page-header" className={styles.root}>
    <h1 className={styles.title}>{children}</h1>
  </div>
)
