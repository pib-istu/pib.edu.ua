import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { PHOTO_NAMES } from './11-stud-life.photos'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Студентське життя'

const PHOTOS = findPhotos(
  '11-stud-life',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/11-stud-life',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/11-stud-life',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  PHOTO_NAMES,
)

export default () => <Album title="Студентське життя" photos={PHOTOS} />
