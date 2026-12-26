import type { FC } from 'react'

import type { PhotoUrls } from './Album.helpers'
import styles from './Photo.module.scss'

interface Props {
  readonly photo: PhotoUrls
  readonly alt: string
}

/** Photo of an album that opens in full size */
export const Photo: FC<Props> = ({ photo: { original, preview }, alt }) => (
  <div className={styles.root}>
    <a className={styles.link} href={original} aria-label={alt}>
      <img className={styles.image} {...preview} alt={alt} loading="lazy" />
    </a>
  </div>
)
