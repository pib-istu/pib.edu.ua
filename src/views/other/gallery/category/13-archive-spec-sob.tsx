import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { PHOTO_NAMES } from './13-archive-spec-sob.photos'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Спеціалізація Безпека підприємницької діяльності'

const PHOTOS = findPhotos(
  '13-archive-spec-sob',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/13-archive-spec-sob',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/13-archive-spec-sob',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  PHOTO_NAMES,
)

export default () => (
  <Album
    title="Спеціалізація Безпека підприємницької діяльності"
    photos={PHOTOS}
  />
)
