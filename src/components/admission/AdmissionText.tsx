import type { FC, PropsWithChildren } from 'react'

import styles from './AdmissionText.module.scss'

interface Props {
  /** Separates it from what is above */
  readonly hasGap?: boolean
}

/** Paragraph inside `AdmissionStep` */
export const AdmissionText: FC<PropsWithChildren<Props>> = ({
  hasGap = false,
  children,
}) => (
  <p className={`${styles.root} ${hasGap ? styles.hasGap : ''}`}>{children}</p>
)
