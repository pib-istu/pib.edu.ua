import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { PHOTO_NAMES } from './25-archive-2011-09-30.photos'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Екскурсія до Полтавського краєзнавчого музею 2011'

const PHOTOS = findPhotos(
  '25-archive-2011-09-30',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/25-archive-2011-09-30',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/25-archive-2011-09-30',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  PHOTO_NAMES,
)

export default () => (
  <Album
    title="Екскурсія до Полтавського краєзнавчого музею 2011"
    photos={PHOTOS}
  />
)
