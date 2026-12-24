import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { PHOTO_NAMES } from './5-archive-2008-10-15.photos'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - 10-річний ювілей! Вручення дипломів 2009'

const PHOTOS = findPhotos(
  '5-archive-2008-10-15',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/5-archive-2008-10-15',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/5-archive-2008-10-15',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  PHOTO_NAMES,
)

export default () => (
  <Album title="10-річний ювілей! Вручення дипломів 2009" photos={PHOTOS} />
)
