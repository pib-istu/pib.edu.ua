import type { FC } from 'react'

import { PageHeading } from '../PageHeading'
import { PageContent } from '../layout/PageContent'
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
  <PageContent shouldShowSidebar={false}>
    <PageHeading>{`Фотоархів - ${title}`}</PageHeading>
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
  </PageContent>
)
