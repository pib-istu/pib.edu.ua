import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - З вдячністю за подвиг 2011'

const PHOTOS = findPhotos(
  '17-archive-2010-04-29',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/17-archive-2010-04-29',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/17-archive-2010-04-29',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  [
    'SAM_1140.JPG',
    'P4295670.JPG',
    'P4295647.JPG',
    'P4292932.JPG',
    'P4292930.JPG',
    'P4292928.JPG',
    'P4292917.JPG',
    'P4292914.JPG',
    'P4292908.JPG',
    'P4292906.JPG',
    'P4292891.JPG',
    'P4292884.JPG',
    'P4292872.JPG',
    'P4292868.JPG',
    'P4292867.JPG',
    'P4292866.JPG',
    'P4292858.JPG',
  ],
)

export default () => (
  <Album title="З вдячністю за подвиг 2011" photos={PHOTOS} />
)
