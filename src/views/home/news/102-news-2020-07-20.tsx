import { ArticleHeader } from 'components/ArticleHeader'
import { findArticle } from 'components/articles'
import { findPhotos } from 'components/gallery/Album.helpers'
import { AlbumPhotos } from 'components/gallery/AlbumPhotos'
import { PageContent } from 'components/layout/PageContent'
import styles from './article.module.scss'

const ARTICLE = findArticle('/home/news/102-news-2020-07-20')

export const title = `ПІБ МНТУ - Полтавський інститут бізнесу - ${ARTICLE.title}`

const PHOTOS = findPhotos(
  '102-news-2020-07-20',
  {
    originals: import.meta.glob<string>('./*', {
      base: './assets/102-news-2020-07-20',
      query: '?url',
      import: 'default',
      eager: true,
    }),
    previews: import.meta.glob<PreviewImage>('./*', {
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
    <PageContent hasSidebar={true}>
      <div className={styles.withPhotos}>
        <ArticleHeader {...ARTICLE} level={1} />
        <p>
          17 лютого 2020 року студенти Полтавського інституту бізнесу та
          Полтавського бізнес-коледжу відвідали Музей військових конфліктів.
        </p>
        <AlbumPhotos title={ARTICLE.title} photos={PHOTOS} />
      </div>
    </PageContent>
  )
}
