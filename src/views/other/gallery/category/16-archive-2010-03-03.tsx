import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Отакі ми розумні!'

const PHOTOS = findPhotos(
  '16-archive-2010-03-03',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/16-archive-2010-03-03',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/16-archive-2010-03-03',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  [
    'P3034639.JPG',
    'P3034638.JPG',
    'P3034637.JPG',
    'P3034636.JPG',
    'P3034635.JPG',
    'P3034634.JPG',
    'P3034633.JPG',
    'P3034632.JPG',
    'P3034631.JPG',
    'P3034630.JPG',
    'P3034629.JPG',
    'P3034628.JPG',
    'P3034627.JPG',
    'P3034626.JPG',
    'P3034625.JPG',
    'P3034624.JPG',
    'P3034623.JPG',
  ],
)

export default () => <Album title="Отакі ми розумні!" photos={PHOTOS} />
