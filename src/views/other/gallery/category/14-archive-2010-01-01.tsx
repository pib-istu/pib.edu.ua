import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Поїздка до Диканьки'

const PHOTOS = findPhotos(
  '14-archive-2010-01-01',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/14-archive-2010-01-01',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/14-archive-2010-01-01',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  [
    'IMG_0997.JPG',
    'IMG_0996.JPG',
    'IMG_0993.JPG',
    'IMG_0992.JPG',
    'IMG_0990.JPG',
    'IMG_0988.JPG',
    'IMG_0985.JPG',
    'IMG_0982.JPG',
    'IMG_0980.JPG',
    'IMG_0977.JPG',
    'IMG_0976.JPG',
    'IMG_0975.JPG',
    'IMG_0972.JPG',
    'IMG_0969.JPG',
    'IMG_0968.JPG',
    'IMG_0966.JPG',
    'IMG_0965.JPG',
    'IMG_0959.JPG',
    'IMG_0952.JPG',
    'IMG_0951.JPG',
    'IMG_0950.JPG',
    'IMG_0947.JPG',
    'IMG_0941.JPG',
    'IMG_0940.JPG',
    'IMG_0939.JPG',
    'IMG_0935.JPG',
    'IMG_0934.JPG',
    'IMG_0933.JPG',
    'IMG_0932.JPG',
    'IMG_0930.JPG',
    'IMG_0929.JPG',
    'IMG_0926.JPG',
    'IMG_0924.JPG',
    'IMG_0923.JPG',
    'IMG_0922.JPG',
    'IMG_0920.JPG',
    'IMG_0919.JPG',
    'IMG_0918.JPG',
    'IMG_0917.JPG',
    'IMG_0916.JPG',
    'IMG_0915.JPG',
  ],
)

export default () => <Album title="Поїздка до Диканьки" photos={PHOTOS} />
