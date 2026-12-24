import type { FC, PropsWithChildren } from 'react'

import styles from './SectionHeading.module.scss'

export const SectionHeading: FC<PropsWithChildren> = ({ children }) => (
  <h2 className={styles.root}>{children}</h2>
)
