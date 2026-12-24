import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { PHOTO_NAMES } from './27-archive-2011-10-19.photos'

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
  PHOTO_NAMES,
)

export default () => (
  <Album title="Які чарівні очі у казок! 2012" photos={PHOTOS} />
)
