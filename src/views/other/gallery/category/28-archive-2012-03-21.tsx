import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { PHOTO_NAMES } from './28-archive-2012-03-21.photos'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Змагання з боулінгу 2012'

const PHOTOS = findPhotos(
  '28-archive-2012-03-21',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/28-archive-2012-03-21',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/28-archive-2012-03-21',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  PHOTO_NAMES,
)

export default () => <Album title="Змагання з боулінгу 2012" photos={PHOTOS} />
