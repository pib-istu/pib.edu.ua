import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { PHOTO_NAMES } from './2-archive-2008-02-13.photos'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Свято юридичного факультету 2008'

const PHOTOS = findPhotos(
  '2-archive-2008-02-13',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/2-archive-2008-02-13',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/2-archive-2008-02-13',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  PHOTO_NAMES,
)

export default () => (
  <Album title="Свято юридичного факультету 2008" photos={PHOTOS} />
)
