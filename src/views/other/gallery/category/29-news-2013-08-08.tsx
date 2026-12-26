import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { ALBUM } from './29-news-2013-08-08.album'

export const title = `ПІБ МНТУ - Полтавський інститут бізнесу - Фотоархів - ${ALBUM.title}`

/** The news about this event shows them too */
export const PHOTOS = findPhotos(
  '29-news-2013-08-08',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/29-news-2013-08-08',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<PreviewImage>('./*', {
      base: '../../../../assets/gallery/29-news-2013-08-08',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  ALBUM.photoNames,
)

export default () => <Album title={ALBUM.title} photos={PHOTOS} />
