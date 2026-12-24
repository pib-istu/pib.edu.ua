import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { PHOTO_NAMES } from './29-news-2013-08-08.photos'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Чемпіонат світу з  підводного спорту 2013'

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
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/29-news-2013-08-08',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  PHOTO_NAMES,
)

export default () => (
  <Album
    title="Чемпіонат світу з підводного спорту 2013"
    photoTitle="Чемпіонат світу з  підводного спорту 2013"
    photos={PHOTOS}
  />
)
