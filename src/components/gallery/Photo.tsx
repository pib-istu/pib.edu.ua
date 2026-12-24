import type { FC } from 'react'

import type { Photo as PhotoUrls } from './Album.helpers'
import styles from './Photo.module.scss'
import photoBox from './photoBox.module.scss'

interface Props {
  readonly photo: PhotoUrls
  /** Shown when hovering the photo */
  readonly title: string
}

/** Photo of an album that opens in full size */
export const Photo: FC<Props> = ({ photo: { original, preview }, title }) => (
  <div className={`${styles.root} ${photoBox.root}`}>
    <a className={styles.link} title={title} href={original}>
      <img src={preview} alt={title} />
    </a>
  </div>
)
