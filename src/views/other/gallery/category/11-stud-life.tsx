import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Студентське життя'

const PHOTOS = findPhotos(
  '11-stud-life',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/11-stud-life',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/11-stud-life',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  [
    'File0019.jpg',
    'File0018.jpg',
    '18.jpg',
    '17.jpg',
    '16.jpg',
    '15.jpg',
    '14.jpg',
    '13.jpg',
    '12.jpg',
    '11.jpg',
    '10.jpg',
    '9.jpg',
    '8.jpg',
    '7.jpg',
    '6.jpg',
    '5.jpg',
    '4.jpg',
    '3.jpg',
    '2.jpg',
    '1.JPG',
  ],
)

export default () => <Album title="Студентське життя" photos={PHOTOS} />
