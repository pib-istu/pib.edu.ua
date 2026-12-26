import { ArticleHeader } from 'components/ArticleHeader'
import { findArticle } from 'components/articles'
import { findPhotos } from 'components/gallery/Album.helpers'
import { AlbumPhotos } from 'components/gallery/AlbumPhotos'
import { PageContent } from 'components/layout/PageContent'
import styles from './article.module.scss'

const ARTICLE = findArticle('/home/news/101-news-2020-07-19')

export const title = `ПІБ МНТУ - Полтавський інститут бізнесу - ${ARTICLE.title}`

const PHOTOS = findPhotos(
  '101-news-2020-07-19',
  {
    originals: import.meta.glob<string>('./*', {
      base: './assets/101-news-2020-07-19',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<PreviewImage>('./*', {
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
      <div className={styles.withPhotos}>
        <ArticleHeader {...ARTICLE} level={1} />
        <p>
          5 березня 2020 року Студентський парламент спільно з
          навчально-виховним департаментом навчального закладу привітав
          представниць жіночої статі зі святом та подарував приємні емоції.
        </p>
        <AlbumPhotos title={ARTICLE.title} photos={PHOTOS} />
      </div>
    </PageContent>
  )
}
