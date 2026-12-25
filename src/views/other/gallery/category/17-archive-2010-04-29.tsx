import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { PHOTO_NAMES } from './17-archive-2010-04-29.photos'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - З вдячністю за подвиг 2011'

const PHOTOS = findPhotos(
  '17-archive-2010-04-29',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/17-archive-2010-04-29',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/17-archive-2010-04-29',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  PHOTO_NAMES,
)

export default () => (
  <Album title="З вдячністю за подвиг 2011" photos={PHOTOS} />
)
