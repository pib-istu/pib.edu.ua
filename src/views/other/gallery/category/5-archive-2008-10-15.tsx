import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { ALBUM } from './5-archive-2008-10-15.album'

export const title = `ПІБ МНТУ - Полтавський інститут бізнесу - Фотоархів - ${ALBUM.title}`

const PHOTOS = findPhotos(
  '5-archive-2008-10-15',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/5-archive-2008-10-15',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<PreviewImage>('./*', {
      base: '../../../../assets/gallery/5-archive-2008-10-15',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  ALBUM.photoNames,
)

export default () => <Album title={ALBUM.title} photos={PHOTOS} />
