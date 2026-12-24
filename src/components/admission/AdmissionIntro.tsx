import type { FC, PropsWithChildren } from 'react'

import styles from './AdmissionIntro.module.scss'

export const AdmissionIntro: FC<PropsWithChildren> = ({ children }) => (
  <div id="intro">
    <div className={styles.icon} />
    <p className={styles.text}>{children}</p>
  </div>
)
