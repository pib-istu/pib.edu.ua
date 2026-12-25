import type { FC } from 'react'

import type { Photo as PhotoUrls } from './Album.helpers'
import styles from './Photo.module.scss'

interface Props {
  readonly photo: PhotoUrls
  /** Shown when hovering the photo */
  readonly title: string
}

/** Photo of an album that opens in full size */
export const Photo: FC<Props> = ({ photo: { original, preview }, title }) => (
  <div className={styles.root}>
    <a className={styles.link} title={title} href={original}>
      <img className={styles.image} src={preview} alt={title} />
    </a>
  </div>
)
