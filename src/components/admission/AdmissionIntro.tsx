import type { FC, PropsWithChildren } from 'react'

import styles from './AdmissionIntro.module.scss'

export const AdmissionIntro: FC<PropsWithChildren> = ({ children }) => (
  <p className={styles.root}>{children}</p>
)
