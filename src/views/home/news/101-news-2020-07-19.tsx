import { ArticleHeader } from 'components/ArticleHeader'
import { findPhotos } from 'components/gallery/Album.helpers'
import { NewsPhotos } from 'components/gallery/NewsPhotos'
import { PageContent } from 'components/layout/PageContent'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Захід до Міжнародного жіночого дня'

const PHOTOS = findPhotos(
  '101-news-2020-07-19',
  {
    originals: import.meta.glob<string>('./*', {
      base: './assets/101-news-2020-07-19',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<string>('./*', {
      base: './assets/101-news-2020-07-19',
      query: '?whole-preview',
      import: 'default',
      eager: true,
    }),
  },
  [
    'IMG_9494.JPG',
    'IMG_9508.JPG',
    'IMG_9543.JPG',
    'IMG_9561.JPG',
    'IMG_9572.JPG',
  ],
)

export default () => {
  return (
    <PageContent shouldShowSidebar={true}>
      <div>
        <ArticleHeader
          date="19.07.2020"
          title="Захід до Міжнародного жіночого дня"
          href="/home/news/101-news-2020-07-19"
          level={1}
        />
        <p>
          5 березня 2020 року Студентський парламент спільно з навчально-
          виховним департаментом навчального закладу привітав представниць
          жіночої статі зі святом та подарував приємні емоції.
        </p>
        <NewsPhotos
          title="Захід до Міжнародного жіночого дня"
          photos={PHOTOS}
        />
        <div style={{ clear: 'both' }}> </div>
        <div style={{ height: '25px' }} />
      </div>
    </PageContent>
  )
}
