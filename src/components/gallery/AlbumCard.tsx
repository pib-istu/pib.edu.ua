import type { FC } from 'react'

import styles from './AlbumCard.module.scss'

interface Props {
  readonly href: string
  readonly title: string
  readonly coverSrc: string
  readonly photoCount: number
}

/** Link to an album */
export const AlbumCard: FC<Props> = ({ href, title, coverSrc, photoCount }) => (
  <div className={styles.root}>
    <a href={href} className={styles.cover} aria-label={title}>
      <img src={coverSrc} alt={title} />
    </a>
    <div className={styles.text}>
      <a href={href} className={styles.title}>
        {title}
      </a>{' '}
      <span className={styles.count}>{`(${photoCount})`}</span>
    </div>
  </div>
)
