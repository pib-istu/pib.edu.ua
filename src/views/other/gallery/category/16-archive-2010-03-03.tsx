import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { PHOTO_NAMES } from './16-archive-2010-03-03.photos'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Отакі ми розумні!'

const PHOTOS = findPhotos(
  '16-archive-2010-03-03',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/16-archive-2010-03-03',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/16-archive-2010-03-03',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  PHOTO_NAMES,
)

export default () => <Album title="Отакі ми розумні!" photos={PHOTOS} />
