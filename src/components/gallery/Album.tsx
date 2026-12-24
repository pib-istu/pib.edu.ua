import type { FC } from 'react'

import { PageHeader } from '../PageHeader'
import { WithSidebar } from '../layout/WithSidebar'
import type { Photo as PhotoUrls } from './Album.helpers'
import styles from './Album.module.scss'
import { Photo } from './Photo'

interface Props {
  readonly title: string
  /** Shown with the number of the photo when hovering it. Defaults to `title` */
  readonly photoTitle?: string
  readonly photos: readonly PhotoUrls[]
}

export const Album: FC<Props> = ({ title, photoTitle = title, photos }) => (
  <WithSidebar shouldShowSidebar={false}>
    <PageHeader>{`Фотоархів - ${title}`}</PageHeader>
    <div className={styles.back}>
      <a href="/other/gallery" className={styles.backLink}>
        До фотоархіву
      </a>
    </div>
    <div className={styles.photos}>
      {photos.map((photo, index) => (
        <Photo
          key={photo.original}
          photo={photo}
          title={`${photoTitle}, фото ${index + 1}`}
        />
      ))}
    </div>
  </WithSidebar>
)
