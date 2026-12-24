import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Вручення дипломів 2008'

const PHOTOS = findPhotos(
  '4-archive-2008-03-21',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/4-archive-2008-03-21',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/4-archive-2008-03-21',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  [
    'PA300776.JPG',
    'PA300765.JPG',
    'PA300449.JPG',
    'P3290594.JPG',
    'P3210134.JPG',
    'P3210132.JPG',
    'P3210129.JPG',
    'P3210128.JPG',
    'P3210126.JPG',
    'P3210125.JPG',
    'P3210121.JPG',
    'P3210119.JPG',
    'DSC02282.JPG',
  ],
)

export default () => <Album title="Вручення дипломів 2008" photos={PHOTOS} />
