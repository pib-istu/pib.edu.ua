import { Album } from 'components/gallery/Album'
import { findPhotos } from 'components/gallery/Album.helpers'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Фотоархів - Конференція 2016 «Актуальні проблеми розвитку сучасної науки»'

/** The news about this event shows them too */
export const PHOTOS = findPhotos(
  '31-news-2016-05-19',
  {
    originals: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/31-news-2016-05-19',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: '../../../../assets/gallery/31-news-2016-05-19',
      query: '?preview',
      import: 'default',
      eager: true,
    }),
  },
  [
    'img_9742.jpg',
    'img_9731.jpg',
    'img_9725.jpg',
    'img_9723.jpg',
    'img_9715.jpg',
    'img_9668.jpg',
    'img_9661.jpg',
    'img_9650.jpg',
    'img_9645.jpg',
    'img_9639.jpg',
    'img_9631.jpg',
    'img_9630.jpg',
    'aaimg_9640.jpg',
  ],
)

export default () => (
  <Album
    title="Конференція 2016 «Актуальні проблеми розвитку сучасної науки»"
    photos={PHOTOS}
  />
)
