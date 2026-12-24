import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { PHOTO_NAMES } from './10-military.photos'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Навчання на військовій кафедрі'

const PHOTOS = findPhotos(
  '10-military',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/10-military',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/10-military',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  PHOTO_NAMES,
)

export default () => (
  <Album title="Навчання на військовій кафедрі" photos={PHOTOS} />
)
