import type { FC, PropsWithChildren } from 'react'

import styles from './ColumnList.module.scss'

/** Two `ColumnList` side by side */
export const ColumnLists: FC<PropsWithChildren> = ({ children }) => (
  <div className={styles.root}>{children}</div>
)

export const ColumnList: FC<PropsWithChildren> = ({ children }) => (
  <ul className={styles.list}>{children}</ul>
)
