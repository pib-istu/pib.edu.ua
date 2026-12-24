import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { PHOTO_NAMES } from './14-archive-2010-01-01.photos'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Поїздка до Диканьки'

const PHOTOS = findPhotos(
  '14-archive-2010-01-01',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/14-archive-2010-01-01',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/14-archive-2010-01-01',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  PHOTO_NAMES,
)

export default () => <Album title="Поїздка до Диканьки" photos={PHOTOS} />
