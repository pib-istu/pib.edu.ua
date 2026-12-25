import { ArticleHeader } from 'components/ArticleHeader'
import { findArticle } from 'components/articles'
import { NewsPhotos } from 'components/gallery/NewsPhotos'
import { PageContent } from 'components/layout/PageContent'
import { PHOTOS } from '../../other/gallery/category/32-news-2016-06-07'

const ARTICLE = findArticle('/home/news/81-news-2016-06-07')

export const title = `ПІБ МНТУ - Полтавський інститут Бізнесу - ${ARTICLE.title}`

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
          Активну участь у змаганнях прийняли студенти всіх спеціальностей
          навчального закладу.
        </p>
        <p>
          Перемогла на чемпіонаті команда у складі <b>Д. Мандриченка</b>,{' '}
          <b>О. Косяка</b>, <b>А. Пальохи</b>, <b>Д. Васильєва</b>,{' '}
          <b>С. Лошкарьова</b>.
        </p>
        <p>Вітаємо переможців!</p>
        <NewsPhotos title={ARTICLE.title} photos={PHOTOS} />
        <div style={{ clear: 'both' }}> </div>
      </div>
    </PageContent>
  )
}
