import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'

export { default as Head } from 'components/GalleryLegacyStyles'
export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Зустріч з отаманом 2010'

const PHOTOS = findPhotos(
  '22-archive-2010-12-07',
  import.meta.glob<string>('./{large,medium}/*', {
    base: '../../../../assets/gallery/22-archive-2010-12-07',
    query: '?url',
    import: 'default',
    eager: true,
  }),
  ['PC070032.JPG', 'PC070031.JPG', 'PC070030.JPG', 'PC070029.JPG'],
)

export default () => (
  <Album
    id="22-archive-2010-12-07"
    title="Зустріч з отаманом 2010"
    photos={PHOTOS}
  />
)
