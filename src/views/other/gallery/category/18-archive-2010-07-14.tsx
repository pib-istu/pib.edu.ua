import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'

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
  [
    'IMG_0683.jpg',
    'IMG_0672.jpg',
    'IMG_0671.jpg',
    'IMG_0670.jpg',
    'IMG_0669.jpg',
    'IMG_0668.jpg',
  ],
)

export default () => <Album title="День міста 2011" photos={PHOTOS} />
