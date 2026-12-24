import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Які чарівні очі у казок! 2012'

const PHOTOS = findPhotos(
  '27-archive-2011-10-19',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/27-archive-2011-10-19',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/27-archive-2011-10-19',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  [
    'SAM_1238.JPG',
    'SAM_1237.JPG',
    'SAM_1236.JPG',
    'SAM_1235.JPG',
    'SAM_1234.JPG',
    'SAM_1233.JPG',
    'SAM_1232.JPG',
    'SAM_1230.JPG',
    'SAM_1229.JPG',
    'SAM_1226.JPG',
    'SAM_1225.JPG',
    'SAM_1224.JPG',
    'SAM_1223.JPG',
    'SAM_1222.JPG',
    'SAM_1221.JPG',
    'SAM_1220.JPG',
    'SAM_1216.JPG',
    'SAM_1215.JPG',
    'SAM_1214.JPG',
  ],
)

export default () => (
  <Album title="Які чарівні очі у казок! 2012" photos={PHOTOS} />
)
