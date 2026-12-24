import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'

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
  [
    'P2130060.JPG',
    'P2130059.JPG',
    'P2130057-1.jpg',
    'P2130056-1.jpg',
    'P2130055-1.jpg',
    'P2130053-1.jpg',
    'P2130052-1.jpg',
    'P2130048.JPG',
    'P2130047.JPG',
    'P2130046.JPG',
    'P2130044.JPG',
    'P2130043-1.jpg',
    'P2130042.JPG',
    'P2130040.JPG',
    'P2130038.JPG',
    'P2130037.JPG',
    'P2130036.JPG',
    'P2130035.JPG',
    'P2130034.JPG',
    'P2130029.JPG',
    'IMG_0042.JPG',
    'IMG_0031.JPG',
    'IMG_0026.JPG',
    'IMG_0023.JPG',
    'IMG_0017.JPG',
    'IMG_0014.JPG',
    'IMG_0013.JPG',
    'IMG_0008.JPG',
  ],
)

export default () => (
  <Album title="Свято юридичного факультету 2008" photos={PHOTOS} />
)
