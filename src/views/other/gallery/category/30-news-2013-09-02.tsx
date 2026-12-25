import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'

export { default as Head } from 'components/GalleryLegacyStyles'
export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - День знань 2013'

/** The news about this event shows them too */
export const PHOTOS = findPhotos(
  '30-news-2013-09-02',
  import.meta.glob<string>('./{large,medium}/*', {
    base: '../../../../assets/gallery/30-news-2013-09-02',
    query: '?url',
    import: 'default',
    eager: true,
  }),
  ['img_3545.jpg', 'img_3541.jpg', 'img_3526.jpg', 'img_3524.jpg'],
)

export default () => (
  <Album id="30-news-2013-09-02" title="День знань 2013" photos={PHOTOS} />
)
