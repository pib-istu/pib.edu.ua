import { HighlightLink } from 'components/HighlightLink'
import { ArticleHeader } from 'components/ArticleHeader'
import { findArticle } from 'components/articles'
import { PageContent } from 'components/layout/PageContent'

const ARTICLE = findArticle('/home/news/89-news-2019-12-09')

export const title = `ПІБ МНТУ - Полтавський інститут бізнесу - ${ARTICLE.title}`

export default () => {
  return (
    <PageContent hasSidebar={true}>
      <div>
        <ArticleHeader {...ARTICLE} level={1} />
        <p>Шановні студенти!</p>
        <p>Надаємо загальну інформацію щодо пробного ЗНО-2020:</p>
        <p>
          <HighlightLink href="/media/docs/news/news-2019-12-09/пробне-ЗНО-2020.pdf">
            Порядок проведення пробного ЗНО-2020
          </HighlightLink>
        </p>
      </div>
    </PageContent>
  )
}
