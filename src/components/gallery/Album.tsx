import type { FC } from 'react'

import { PageHeading } from '../PageHeading'
import { PageContent } from '../layout/PageContent'
import type { PhotoUrls } from './Album.helpers'
import styles from './Album.module.scss'
import { AlbumPhotos } from './AlbumPhotos'

interface Props {
  readonly title: string
  /** Describes each photo together with its number. Defaults to `title` */
  readonly photoTitle?: string
  readonly photos: readonly PhotoUrls[]
}

export const Album: FC<Props> = ({ title, photoTitle = title, photos }) => (
  <PageContent hasSidebar={false}>
    <PageHeading>{`Фотоархів - ${title}`}</PageHeading>
    <div className={styles.back}>
      <a href="/other/gallery" className={styles.backLink}>
        До фотоархіву
      </a>
    </div>
    <div className={styles.photos}>
      <AlbumPhotos title={photoTitle} photos={photos} />
    </div>
  </PageContent>
)
