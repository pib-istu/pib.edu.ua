import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { PHOTO_NAMES } from './12-beauty.photos'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Красуні ПІБ МНТУ'

const PHOTOS = findPhotos(
  '12-beauty',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/12-beauty',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/12-beauty',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  PHOTO_NAMES,
)

export default () => <Album title="Красуні ПІБ МНТУ" photos={PHOTOS} />
