import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { PHOTO_NAMES } from './31-news-2016-05-19.photos'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Конференція 2016 «Актуальні проблеми розвитку сучасної науки»'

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
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/31-news-2016-05-19',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  PHOTO_NAMES,
)

export default () => (
  <Album
    title="Конференція 2016 «Актуальні проблеми розвитку сучасної науки»"
    photos={PHOTOS}
  />
)
