import clsx from 'clsx'
import type { FC } from 'react'

import styles from './BlogDate.module.scss'

export const BlogDate: FC<{ readonly children: string }> = ({ children }) => (
  <div className={clsx('date', styles.root)}>{children}</div>
)
