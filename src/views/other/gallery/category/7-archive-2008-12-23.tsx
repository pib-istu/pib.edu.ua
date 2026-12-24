import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - А так ми танцюємо :)'

const PHOTOS = findPhotos(
  '7-archive-2008-12-23',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/7-archive-2008-12-23',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/7-archive-2008-12-23',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  [
    'IMG_9352.jpg',
    'IMG_9351.jpg',
    'IMG_9350.jpg',
    'IMG_9349.jpg',
    'IMG_9348.jpg',
    'IMG_9347.jpg',
    'IMG_9346.jpg',
    'IMG_9345.jpg',
    'IMG_9344.jpg',
    'IMG_9343.jpg',
    'IMG_9342.jpg',
    'IMG_9341.jpg',
    'IMG_9340.jpg',
    'IMG_9339.jpg',
    'IMG_9326.jpg',
    'IMG_9325.jpg',
    'IMG_9324.jpg',
    'IMG_9323.jpg',
    'IMG_9322.jpg',
    'IMG_9321.jpg',
    'IMG_9320.jpg',
    'IMG_9319.jpg',
    'IMG_9318.jpg',
    'IMG_9317.jpg',
    'IMG_9315.jpg',
    'IMG_9314.jpg',
    'IMG_9313.jpg',
    'IMG_9312.jpg',
  ],
)

export default () => <Album title="А так ми танцюємо :)" photos={PHOTOS} />
