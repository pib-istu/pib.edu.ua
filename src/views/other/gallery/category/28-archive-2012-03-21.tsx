import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Змагання з боулінгу 2012'

const PHOTOS = findPhotos(
  '28-archive-2012-03-21',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/28-archive-2012-03-21',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/28-archive-2012-03-21',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  [
    '_DSC2222.jpg',
    '_DSC2221.jpg',
    '_DSC2220.jpg',
    '_DSC2175.jpg',
    '_DSC2172.jpg',
    '_DSC2170.jpg',
    '_DSC2168.jpg',
    '_DSC2166.jpg',
    '_DSC2165.jpg',
    '_DSC2164.jpg',
    '_DSC2162.jpg',
    '_DSC2161.jpg',
    '_DSC2160.jpg',
    '_DSC2000.jpg',
  ],
)

export default () => <Album title="Змагання з боулінгу 2012" photos={PHOTOS} />
