import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { PHOTO_NAMES } from './6-sport-life.photos'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Спортивне життя'

const PHOTOS = findPhotos(
  '6-sport-life',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/6-sport-life',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/6-sport-life',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  PHOTO_NAMES,
)

export default () => <Album title="Спортивне життя" photos={PHOTOS} />
