import type { FC } from 'react'

import styles from './CourseWithCode.module.scss'

interface Props {
  readonly code: string
  readonly children: string
}

export const CourseWithCode: FC<Props> = ({ code, children }) => (
  <div className={styles.root}>
    <span className={styles.code}>{`${code} `}</span>
    <span>{children}</span>
  </div>
)
