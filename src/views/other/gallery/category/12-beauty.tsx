import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Красуні ПІБ МНТУ'

const PHOTOS = findPhotos(
  '12-beauty',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/12-beauty',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/12-beauty',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  [
    'photo_ar.jpg',
    'photo039.jpg',
    'scan-29.jpg',
    'scan-28.jpg',
    'scan-27.jpg',
    'scan-26.jpg',
    'scan-25.jpg',
    'scan-24.jpg',
    'scan-23.jpg',
    'scan-22.jpg',
    'scan-21.jpg',
    'scan-20.jpg',
    'scan-19.jpg',
    'scan-18.jpg',
    'scan-17.jpg',
    'scan-16.jpg',
    'scan-15.jpg',
    'scan-14.jpg',
    'scan-13.jpg',
    'scan-12.jpg',
    'scan-11.jpg',
    'scan-10.jpg',
    'scan-9.jpg',
    'scan-8.jpg',
    'scan-7.jpg',
    'scan-6.jpg',
    'scan-5.jpg',
    'scan-4.jpg',
    'scan-3.jpg',
    'scan-2.jpg',
    'scan-1.jpg',
    'IMG_0512.JPG',
    'IMG_0489.JPG',
    'IMG_0461.JPG',
    'IMG_0070.JPG',
    'DSC05809.JPG',
    'DSC01557.jpg',
    'DSC00330.jpg',
    'DSC00174.jpg',
    '020320091601.jpg',
  ],
)

export default () => <Album title="Красуні ПІБ МНТУ" photos={PHOTOS} />
