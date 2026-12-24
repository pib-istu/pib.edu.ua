import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { PHOTO_NAMES } from './19-activists.photos'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Наші активісти'

const PHOTOS = findPhotos(
  '19-activists',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/19-activists',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/19-activists',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  PHOTO_NAMES,
)

export default () => <Album title="Наші активісти" photos={PHOTOS} />
