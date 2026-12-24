import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { PHOTO_NAMES } from './15-archive-2010-02-04.photos'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Пропагуємо здоровий спосіб життя'

const PHOTOS = findPhotos(
  '15-archive-2010-02-04',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/15-archive-2010-02-04',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/15-archive-2010-02-04',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  PHOTO_NAMES,
)

export default () => (
  <Album title="Пропагуємо здоровий спосіб життя" photos={PHOTOS} />
)
