import { findArticle } from 'components/articles'
import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { ALBUM } from './32-news-2016-06-07.album'

export const title = `ПІБ МНТУ - Полтавський інститут бізнесу - Фотоархів - ${ALBUM.title}`

/** The news about this event shows them too */
export const PHOTOS = findPhotos(
  '32-news-2016-06-07',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/32-news-2016-06-07',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<PreviewImage>('./*', {
      base: '../../../../assets/gallery/32-news-2016-06-07',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  ALBUM.photoNames,
)

export default () => (
  <Album
    title={ALBUM.title}
    photoTitle={findArticle('/home/news/81-news-2016-06-07').title}
    photos={PHOTOS}
  />
)
