import type { FC } from 'react'

import type { PhotoUrls } from './Album.helpers'
import styles from './AlbumPhotos.module.scss'
import { Photo } from './Photo'

interface Props {
  /** Each photo adds its number, so their links have different names */
  readonly title: string
  readonly photos: readonly PhotoUrls[]
}

/** Photos of an album, on its own page or inside a news article */
export const AlbumPhotos: FC<Props> = ({ title, photos }) => (
  <div className={styles.root}>
    {photos.map((photo, index) => (
      <Photo
        key={photo.original}
        photo={photo}
        alt={`${title}, фото ${index + 1}`}
      />
    ))}
  </div>
)
