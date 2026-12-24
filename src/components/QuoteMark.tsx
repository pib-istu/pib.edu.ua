import type { FC } from 'react'

import styles from './QuoteMark.module.scss'

/** A big mark at the start of a quote. The text flows around it */
export const QuoteMark: FC = () => <div className={styles.root}>“</div>
