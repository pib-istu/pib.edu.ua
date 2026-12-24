import type { FC, PropsWithChildren } from 'react'

import { EntranceStep } from './EntranceStep'
import styles from './EntranceTerms.module.scss'

export const EntranceTerms: FC<PropsWithChildren> = ({ children }) => (
  <EntranceStep number={2} title="Умови вступу:" className={styles.root}>
    {children}
  </EntranceStep>
)
