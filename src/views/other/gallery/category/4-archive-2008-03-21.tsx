import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { PHOTO_NAMES } from './4-archive-2008-03-21.photos'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Вручення дипломів 2008'

const PHOTOS = findPhotos(
  '4-archive-2008-03-21',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/4-archive-2008-03-21',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/4-archive-2008-03-21',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  PHOTO_NAMES,
)

export default () => <Album title="Вручення дипломів 2008" photos={PHOTOS} />
