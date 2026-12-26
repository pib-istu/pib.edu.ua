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
  <a className={styles.root} href={href}>
    <span className={styles.cover}>
      <img className={styles.image} src={coverSrc} alt="" />
    </span>
    <span className={styles.text}>
      <span className={styles.title}>{title}</span>{' '}
      <span className={styles.count}>{`(${photoCount})`}</span>
    </span>
  </a>
)
