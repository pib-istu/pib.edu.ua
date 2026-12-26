import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { ALBUM } from './20-archive-2010-10-12.album'

export const title = `ПІБ МНТУ - Полтавський інститут бізнесу - Фотоархів - ${ALBUM.title}`

const PHOTOS = findPhotos(
  '20-archive-2010-10-12',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/20-archive-2010-10-12',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<PreviewImage>('./*', {
      base: '../../../../assets/gallery/20-archive-2010-10-12',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  ALBUM.photoNames,
)

export default () => <Album title={ALBUM.title} photos={PHOTOS} />
