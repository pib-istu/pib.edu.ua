import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'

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
  [
    'PB098084.JPG',
    'PB098083.JPG',
    'PB098082.JPG',
    'PB098081.JPG',
    'PB098080.JPG',
    'PB098079.JPG',
    'PB098078.JPG',
    'PB098077.JPG',
    'PB098076.JPG',
    'PB098075.JPG',
    'PB098074.JPG',
    'PB098073.JPG',
    'PB098072.JPG',
    'PB098071.JPG',
    'PB098070.JPG',
    'PB098069.JPG',
    'PB098068.JPG',
    'PB098067.JPG',
    'PB098066.JPG',
  ],
)

export default () => (
  <Album title="Благодійна акція-зустріч з дітьми-сиротами" photos={PHOTOS} />
)
