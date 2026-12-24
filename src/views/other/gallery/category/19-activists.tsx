import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Наші активісти'

const PHOTOS = findPhotos(
  '19-activists',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/19-activists',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/19-activists',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  [
    'P9253015.JPG',
    'P9253008.JPG',
    'P9253001.JPG',
    'P9252995.JPG',
    'P9252994.JPG',
    'P9252989.JPG',
    'P9242975.JPG',
    'P9242965.JPG',
    'P9242958.JPG',
    'P9242950.JPG',
    'P9242943.JPG',
    'P9242922.JPG',
    'P9242912.JPG',
    'P9242906.JPG',
    'P9242897.JPG',
    'P9205158.JPG',
    'P9152768.JPG',
    'P9152765.JPG',
    'P9152758.JPG',
    'P9152741.JPG',
    'P9152739.JPG',
    'P9152728.JPG',
    'P9152719.JPG',
    'P9152710.JPG',
    'P9152705.JPG',
    'P9152696.JPG',
    'P9152689.JPG',
    'P9152682.JPG',
    'P9152676.JPG',
    'P9152673.JPG',
    'P9152669.JPG',
    'P9152668.JPG',
    'P9152667.JPG',
    'P9152660.JPG',
    'P9152655.JPG',
    'P9152652.JPG',
    'P9152649.JPG',
    'P9145049.JPG',
    'P9145043.JPG',
    'P9145033.JPG',
    'P9145025.JPG',
    'P3100012.JPG',
  ],
)

export default () => <Album title="Наші активісти" photos={PHOTOS} />
