import type { FC, PropsWithChildren } from 'react'

import { AdmissionStep } from './AdmissionStep'
import styles from './AdmissionTerms.module.scss'

export const AdmissionTerms: FC<PropsWithChildren> = ({ children }) => (
  <AdmissionStep number={2} title="Умови вступу:" className={styles.root}>
    {children}
  </AdmissionStep>
)
