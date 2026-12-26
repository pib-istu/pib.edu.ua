import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { ALBUM } from './14-archive-2010-01-01.album'

export const title = `ПІБ МНТУ - Полтавський інститут бізнесу - Фотоархів - ${ALBUM.title}`

const PHOTOS = findPhotos(
  '14-archive-2010-01-01',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/14-archive-2010-01-01',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<PreviewImage>('./*', {
      base: '../../../../assets/gallery/14-archive-2010-01-01',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  ALBUM.photoNames,
)

export default () => <Album title={ALBUM.title} photos={PHOTOS} />
