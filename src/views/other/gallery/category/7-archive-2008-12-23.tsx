import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { PHOTO_NAMES } from './7-archive-2008-12-23.photos'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - А так ми танцюємо :)'

const PHOTOS = findPhotos(
  '7-archive-2008-12-23',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/7-archive-2008-12-23',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/7-archive-2008-12-23',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  PHOTO_NAMES,
)

export default () => <Album title="А так ми танцюємо :)" photos={PHOTOS} />
