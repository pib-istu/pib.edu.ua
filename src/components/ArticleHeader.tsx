import type { FC } from 'react'

import type { Article } from './articles'
import styles from './ArticleHeader.module.scss'

interface Props extends Article {
  /** 1 on the article's own page, where nothing else is the main heading */
  readonly level?: 1 | 2
}

/** Date and title of news or an event, in lists and on their own pages */
export const ArticleHeader: FC<Props> = ({ date, title, href, level = 2 }) => {
  const Heading = `h${level}` as const

  return (
    <a className={styles.root} href={href}>
      <div className={styles.date}>{date.split('-').reverse().join('.')}</div>
      <Heading className={styles.title}>
        <span className={styles.text}>{title}</span>
      </Heading>
    </a>
  )
}
