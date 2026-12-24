import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'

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
  [
    'P2044087.JPG',
    'P2044086.JPG',
    'P2044085.JPG',
    'P2044084.JPG',
    'P2044083.JPG',
    'P2044082.JPG',
    'P2044081.JPG',
  ],
)

export default () => (
  <Album title="Пропагуємо здоровий спосіб життя" photos={PHOTOS} />
)
