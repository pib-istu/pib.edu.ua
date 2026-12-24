import type { FC, PropsWithChildren } from 'react'

import styles from './ColumnList.module.scss'

/** A list that takes a half of the page. Two of them in a row stand side by side */
export const ColumnList: FC<PropsWithChildren> = ({ children }) => (
  <ul className={styles.root}>{children}</ul>
)
