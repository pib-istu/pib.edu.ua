import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { PHOTO_NAMES } from './26-archive-2011-10-07.photos'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - День юриста 2011'

const PHOTOS = findPhotos(
  '26-archive-2011-10-07',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/26-archive-2011-10-07',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/26-archive-2011-10-07',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  PHOTO_NAMES,
)

export default () => <Album title="День юриста 2011" photos={PHOTOS} />
