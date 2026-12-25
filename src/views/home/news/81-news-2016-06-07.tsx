import { ArticleHeader } from 'components/ArticleHeader'
import { findArticle } from 'components/articles'
import { AlbumPhotos } from 'components/gallery/AlbumPhotos'
import { PageContent } from 'components/layout/PageContent'
import { PHOTOS } from '../../other/gallery/category/32-news-2016-06-07'

const ARTICLE = findArticle('/home/news/81-news-2016-06-07')

export const title = `ПІБ МНТУ - Полтавський інститут бізнесу - ${ARTICLE.title}`

export default () => {
  return (
    <PageContent hasSidebar={true}>
      <div>
        <ArticleHeader {...ARTICLE} level={1} />
        <p>
          7 червня 2016 року пройшов чемпіонат з міні-футболу на кубок ректора
          Полтавського інституту бізнесу.
        </p>
        <p>
          Активну участь у змаганнях взяли студенти всіх спеціальностей
          навчального закладу.
        </p>
        <p>
          Перемогла на чемпіонаті команда у складі <b>Д. Мандриченка</b>,{' '}
          <b>О. Косяка</b>, <b>А. Пальохи</b>, <b>Д. Васильєва</b>,{' '}
          <b>С. Лошкарьова</b>.
        </p>
        <p>Вітаємо переможців!</p>
        <AlbumPhotos title={ARTICLE.title} photos={PHOTOS} />
      </div>
    </PageContent>
  )
}
