import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'
import { PHOTO_NAMES } from './21-archive-2010-11-09.photos'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Благодійна акція-зустріч з дітьми-сиротами'

const PHOTOS = findPhotos(
  '21-archive-2010-11-09',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/21-archive-2010-11-09',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/21-archive-2010-11-09',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  PHOTO_NAMES,
)

export default () => (
  <Album title="Благодійна акція-зустріч з дітьми-сиротами" photos={PHOTOS} />
)
