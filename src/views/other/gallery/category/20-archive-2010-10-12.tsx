import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { PHOTO_NAMES } from './20-archive-2010-10-12.photos'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Вручення дипломів 2010'

const PHOTOS = findPhotos(
  '20-archive-2010-10-12',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/20-archive-2010-10-12',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/20-archive-2010-10-12',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  PHOTO_NAMES,
)

export default () => <Album title="Вручення дипломів 2010" photos={PHOTOS} />
