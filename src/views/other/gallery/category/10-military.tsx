import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Навчання на військовій кафедрі'

const PHOTOS = findPhotos(
  '10-military',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/10-military',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/10-military',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  [
    'SAM_1223.JPG',
    'PICT2352.JPG',
    'PICT2348.JPG',
    'PICT2345.JPG',
    'PICT2343.JPG',
    'PICT2342.JPG',
    'IMGP1613.jpg',
    'IMGP1612.jpg',
    'IMGP1611.jpg',
    'IMGP1608.jpg',
    'IMGP1607.jpg',
    'IMGP1581.JPG',
  ],
)

export default () => (
  <Album title="Навчання на військовій кафедрі" photos={PHOTOS} />
)
