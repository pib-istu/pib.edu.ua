import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { PHOTO_NAMES } from './32-news-2016-06-07.photos'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Чемпіонат з міні-футболу 2016'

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
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/32-news-2016-06-07',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  PHOTO_NAMES,
)

export default () => (
  <Album
    title="Чемпіонат з міні-футболу 2016"
    photoTitle="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
    photos={PHOTOS}
  />
)
