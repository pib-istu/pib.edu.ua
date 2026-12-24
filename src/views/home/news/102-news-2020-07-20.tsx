import { ArticleHeader } from 'components/ArticleHeader'
import { findPhotos } from 'components/gallery/Album.helpers'
import { NewsPhotos } from 'components/gallery/NewsPhotos'
import { WithSidebar } from 'components/layout/WithSidebar'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Похід в Музей військових конфліктів'

const PHOTOS = findPhotos(
  '102-news-2020-07-20',
  {
    originals: import.meta.glob<string>('./*', {
      base: './assets/102-news-2020-07-20',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: './assets/102-news-2020-07-20',
      query: '?whole-preview',
      import: 'default',
      eager: true,
    }),
  },
  [
    '01.jpg',
    '02.jpg',
    '03.jpg',
    '04.jpg',
    '05.jpg',
    '06.jpg',
    '07.jpg',
    '08.jpg',
    '09.jpg',
    '10.jpg',
    '11.jpg',
    '12.jpg',
    '13.jpg',
    '14.jpg',
    '15.jpg',
  ],
)

export default () => {
  return (
    <WithSidebar shouldShowSidebar={true}>
      <div>
        <ArticleHeader
          date="19.07.2020"
          title="Похід в Музей військових конфліктів"
          href="/home/news/102-news-2020-07-20"
          level={1}
        />
        <p>
          17 лютого 2020 року студенти Полтавського інституту бізнесу та
          Полтавського бізнес-коледжу відвідали Музей військових конфліктів.
        </p>
        <NewsPhotos
          title="Похід в Музей військових конфліктів"
          photos={PHOTOS}
        />
        <div style={{ clear: 'both' }}> </div>
        <div style={{ height: '25px' }} />
      </div>
    </WithSidebar>
  )
}
