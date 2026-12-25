import type { FC, PropsWithChildren } from 'react'

import styles from './EntranceIntro.module.scss'

export const EntranceIntro: FC<PropsWithChildren> = ({ children }) => (
  <div id="intro">
    <div className={styles.icon} />
    <p className={styles.text}>{children}</p>
  </div>
)
