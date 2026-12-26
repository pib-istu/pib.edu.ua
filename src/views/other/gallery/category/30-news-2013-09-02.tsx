import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { ALBUM } from './30-news-2013-09-02.album'

export const title = `ПІБ МНТУ - Полтавський інститут бізнесу - Фотоархів - ${ALBUM.title}`

/** The news about this event shows them too */
export const PHOTOS = findPhotos(
  '30-news-2013-09-02',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/30-news-2013-09-02',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<PreviewImage>('./*', {
      base: '../../../../assets/gallery/30-news-2013-09-02',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  ALBUM.photoNames,
)

export default () => <Album title={ALBUM.title} photos={PHOTOS} />
