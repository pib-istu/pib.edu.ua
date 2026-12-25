import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { PHOTO_NAMES } from './9-stud-balls.photos'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Студентські бали'

const PHOTOS = findPhotos(
  '9-stud-balls',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/9-stud-balls',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/9-stud-balls',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  PHOTO_NAMES,
)

export default () => <Album title="Студентські бали" photos={PHOTOS} />
