import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { ALBUM } from './11-stud-life.album'

export const title = `ПІБ МНТУ - Полтавський інститут бізнесу - Фотоархів - ${ALBUM.title}`

const PHOTOS = findPhotos(
  '11-stud-life',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/11-stud-life',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<PreviewImage>('./*', {
      base: '../../../../assets/gallery/11-stud-life',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  ALBUM.photoNames,
)

export default () => <Album title={ALBUM.title} photos={PHOTOS} />
