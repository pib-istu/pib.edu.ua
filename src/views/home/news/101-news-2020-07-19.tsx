import { ArticleHeader } from 'components/ArticleHeader'
import { findArticle } from 'components/articles'
import { findPhotos } from 'components/gallery/Album.helpers'
import { NewsPhotos } from 'components/gallery/NewsPhotos'
import { PageContent } from 'components/layout/PageContent'

const ARTICLE = findArticle('/home/news/101-news-2020-07-19')

export const title = `ПІБ МНТУ - Полтавський інститут Бізнесу - ${ARTICLE.title}`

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
    <PageContent hasSidebar={true}>
      <div>
        <ArticleHeader {...ARTICLE} level={1} />
        <p>
          5 березня 2020 року Студентський парламент спільно з навчально-
          виховним департаментом навчального закладу привітав представниць
          жіночої статі зі святом та подарував приємні емоції.
        </p>
        <NewsPhotos title={ARTICLE.title} photos={PHOTOS} />
        <div style={{ clear: 'both' }}> </div>
        <div style={{ height: '25px' }} />
      </div>
    </PageContent>
  )
}
