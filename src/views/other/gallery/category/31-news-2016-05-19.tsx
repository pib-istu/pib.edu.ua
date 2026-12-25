import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { ALBUM } from './31-news-2016-05-19.album'

export const title = `ПІБ МНТУ - Полтавський інститут бізнесу - Фотоархів - ${ALBUM.title}`

/** The news about this event shows them too */
export const PHOTOS = findPhotos(
  '31-news-2016-05-19',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/31-news-2016-05-19',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<PreviewImage>('./*', {
      base: '../../../../assets/gallery/31-news-2016-05-19',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  ALBUM.photoNames,
)

export default () => <Album title={ALBUM.title} photos={PHOTOS} />
