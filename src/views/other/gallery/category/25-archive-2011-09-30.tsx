import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Екскурсія до Полтавського краєзнавчого музею 2011'

const PHOTOS = findPhotos(
  '25-archive-2011-09-30',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/25-archive-2011-09-30',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/25-archive-2011-09-30',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  [
    'IMG_1157.JPG',
    '9.jpg',
    '8.jpg',
    '7.jpg',
    '6.jpg',
    '5.jpg',
    '4.jpg',
    '3.jpg',
    '2.jpg',
    '1.jpg',
  ],
)

export default () => (
  <Album
    title="Екскурсія до Полтавського краєзнавчого музею 2011"
    photos={PHOTOS}
  />
)
