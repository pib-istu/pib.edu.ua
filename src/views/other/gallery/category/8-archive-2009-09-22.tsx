import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { PHOTO_NAMES } from './8-archive-2009-09-22.photos'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - День міста 2009'

const PHOTOS = findPhotos(
  '8-archive-2009-09-22',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/8-archive-2009-09-22',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/8-archive-2009-09-22',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  PHOTO_NAMES,
)

export default () => <Album title="День міста 2009" photos={PHOTOS} />
