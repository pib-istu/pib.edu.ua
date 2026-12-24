import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'

export { default as Head } from 'components/GalleryLegacyStyles'
export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Чемпіонат світу з  підводного спорту 2013'

/** The news about this event shows them too */
export const PHOTOS = findPhotos(
  '29-news-2013-08-08',
  import.meta.glob<string>('./{large,medium}/*', {
    base: '../../../../assets/gallery/29-news-2013-08-08',
    query: '?url',
    import: 'default',
    eager: true,
  }),
  [
    'dsc01778_11.jpg',
    'dsc01771.jpg',
    'dsc01768.jpg',
    'dsc01757.jpg',
    'dsc01744.jpg',
    'dsc01697.jpg',
    'dsc01694.jpg',
    'dsc01672.jpg',
    '20kh30.jpg',
  ],
)

export default () => (
  <Album
    id="29-news-2013-08-08"
    title="Чемпіонат світу з підводного спорту 2013"
    photoTitle="Чемпіонат світу з  підводного спорту 2013"
    photos={PHOTOS}
  />
)
