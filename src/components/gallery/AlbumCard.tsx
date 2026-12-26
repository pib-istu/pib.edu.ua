import type { FC } from 'react'

import styles from './AlbumCard.module.scss'

interface Props {
  readonly href: string
  readonly title: string
  readonly cover: PreviewImage
  readonly photoCount: number
}

/** Link to an album */
export const AlbumCard: FC<Props> = ({ href, title, cover, photoCount }) => (
  <a className={styles.root} href={href}>
    <span className={styles.cover}>
      <img className={styles.image} {...cover} alt="" loading="lazy" />
    </span>
    <span className={styles.text}>
      <span className={styles.title}>{title}</span>{' '}
      <span className={styles.count}>{`(${photoCount})`}</span>
    </span>
  </a>
)
