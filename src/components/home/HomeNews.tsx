import type { FC } from 'react'

import { EVENTS, NEWS } from '../articles'
import type { Article } from '../articles'
import styles from './HomeNews.module.scss'

/** As many as fit into the panel */
const MAX_ITEMS = 6
const MAX_TITLE_LENGTH = 100

/**
 * @todo The archive shows two news of 2020-07-19 in another order, by which `NEWS` is sorted.
 *       Remove the sorting when the site has one order for both
 */
const LATEST_NEWS = NEWS.toSorted((a, b) =>
  // By the number in the address
  b.href.localeCompare(a.href, undefined, { numeric: true }),
).slice(0, MAX_ITEMS)

const ArticleItem: FC<Article> = ({ date, title, href }) => (
  <li className={styles.item}>
    <span className={styles.date}>{date}</span>&nbsp;
    <span className={styles.separator}>|</span>&nbsp;
    <a href={href}>
      <span>
        {title.length > MAX_TITLE_LENGTH
          ? `${title.slice(0, MAX_TITLE_LENGTH)}...`
          : title}
      </span>
    </a>
  </li>
)

export const HomeNews: FC = () => {
  return (
    <div className={styles.root}>
      <div className={styles.column}>
        <div className={styles.header}>
          <span className={styles.title}>Останні новини</span>
          <span className={styles.all}>
            <a className={styles.allLink} href="/home/news">
              архів новин
            </a>
          </span>
        </div>
        <div className={styles.content}>
          <ul className={styles.news}>
            {LATEST_NEWS.map((article) => (
              <ArticleItem key={article.href} {...article} />
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.divider} />

      <div className={`${styles.column} ${styles.events}`}>
        <div className={styles.header}>
          <span className={styles.title}>Найближчі події</span>
          <span className={styles.all}>
            <a className={styles.allLink} href="/home/events">
              архів подій
            </a>
          </span>
        </div>
        <div className={styles.content}>
          <ul>
            {EVENTS.slice(0, MAX_ITEMS).map((article) => (
              <ArticleItem key={article.href} {...article} />
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
