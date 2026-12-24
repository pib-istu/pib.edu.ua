import type { FC } from 'react'

import styles from './ArticleHeader.module.scss'

interface Props {
  readonly date: string
  readonly title: string
  readonly href: string
}

/** Date and title of news or an event, in lists and on their own pages */
export const ArticleHeader: FC<Props> = ({ date, title, href }) => (
  <div>
    <div className={styles.date}>{date}</div>
    <h2 className={styles.title}>
      <a href={href} className={styles.link}>
        {title}
      </a>
    </h2>
    <div className={styles.end} />
  </div>
)
