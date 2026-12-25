import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { PHOTO_NAMES } from './24-archive-2011-09-14.photos'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Екскурсія до ботанічного саду ПДПУ ім. В.Г. Короленка 2011'

const PHOTOS = findPhotos(
  '24-archive-2011-09-14',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/24-archive-2011-09-14',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/24-archive-2011-09-14',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  PHOTO_NAMES,
)

export default () => (
  <Album
    title="Екскурсія до ботанічного саду ПДПУ ім. В.Г. Короленка 2011"
    photos={PHOTOS}
  />
)
