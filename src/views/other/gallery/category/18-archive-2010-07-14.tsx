import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { PHOTO_NAMES } from './18-archive-2010-07-14.photos'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - День міста 2011'

const PHOTOS = findPhotos(
  '18-archive-2010-07-14',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/18-archive-2010-07-14',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/18-archive-2010-07-14',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  PHOTO_NAMES,
)

export default () => <Album title="День міста 2011" photos={PHOTOS} />
