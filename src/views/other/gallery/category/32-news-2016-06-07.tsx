import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'

export { default as Head } from 'components/GalleryLegacyStyles'
export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Чемпіонат з міні-футболу 2016'

/** The news about this event shows them too */
export const PHOTOS = findPhotos(
  '32-news-2016-06-07',
  import.meta.glob<string>('./{large,medium}/*', {
    base: '../../../../assets/gallery/32-news-2016-06-07',
    query: '?url',
    import: 'default',
    eager: true,
  }),
  [
    'IMG_9930.JPG',
    'IMG_9825.JPG',
    'IMG_9797.JPG',
    'DSC_0240.JPG',
    'DSC_0220.JPG',
    'DSC_0207.JPG',
    'DSC_0197.JPG',
    'DSC_0189.JPG',
    'DSC_0057.JPG',
    'DSC_0048.JPG',
    'DSC_0043.JPG',
    'DSC_0040.JPG',
    'DSC_0001.JPG',
  ],
)

export default () => (
  <Album
    id="32-news-2016-06-07"
    title="Чемпіонат з міні-футболу 2016"
    photoTitle="Чемпіонат з міні-футболу на кубок ректора Полтавського інституту бізнесу 2016"
    photos={PHOTOS}
    formToken="5588bcc7f3b216ce32c2e6ed3808a272"
  />
)
