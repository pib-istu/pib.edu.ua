import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { PHOTO_NAMES } from './23-archive-2011-06-15.photos'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Вручення дипломів 2011'

const PHOTOS = findPhotos(
  '23-archive-2011-06-15',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/23-archive-2011-06-15',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/23-archive-2011-06-15',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  PHOTO_NAMES,
)

export default () => <Album title="Вручення дипломів 2011" photos={PHOTOS} />
