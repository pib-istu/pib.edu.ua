import type { FC } from 'react'

import type { Photo as PhotoUrls } from './Album.helpers'
import { Photo } from './Photo'

interface Props {
  readonly title: string
  readonly photos: readonly PhotoUrls[]
}

/** Photos of an album inside a news article */
export const NewsPhotos: FC<Props> = ({ title, photos }) => (
  <div>
    {photos.map((photo) => (
      <Photo key={photo.original} photo={photo} title={title} />
    ))}
  </div>
)
