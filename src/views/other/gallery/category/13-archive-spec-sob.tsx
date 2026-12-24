import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Спеціалізація Безпека підприємницької діяльності'

const PHOTOS = findPhotos(
  '13-archive-spec-sob',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/13-archive-spec-sob',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/13-archive-spec-sob',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  [
    'img_116.jpg',
    'img_115.JPG',
    'img_114.JPG',
    'img_113.JPG',
    'img_112.JPG',
    'img_111.JPG',
    'PIC_0044.JPG',
    'PA060006.JPG',
    'P6106076.JPG',
    'P6106016.JPG',
    'P6106014.JPG',
    'P1280243.JPG',
    'P1280177.JPG',
    'P1280176.JPG',
    'P1280121.JPG',
    'P1280022.JPG',
    'P1270991.JPG',
    'P1270946.JPG',
    'P1270934.JPG',
    'P1270932.JPG',
    'P1270903.JPG',
    'P1090003.JPG',
    'P1030025.JPG',
    'IMG_8045.JPG',
    'IMG_8010.JPG',
    'IMG_7972.JPG',
    'IMG_7951.JPG',
    'CIMG1819.JPG',
    'CIMG1806.JPG',
    'CIMG1683.JPG',
    '16.jpg',
    '12.JPG',
    '11.JPG',
    '5.jpg',
    '4.JPG',
    '3.JPG',
    '2.JPG',
    '1.jpg',
  ],
)

export default () => (
  <Album
    title="Спеціалізація Безпека підприємницької діяльності"
    photos={PHOTOS}
  />
)
