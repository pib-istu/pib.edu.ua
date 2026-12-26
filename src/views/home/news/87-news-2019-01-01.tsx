import { HighlightLink } from 'components/HighlightLink'
import { ArticleHeader } from 'components/ArticleHeader'
import { findArticle } from 'components/articles'
import { PageContent } from 'components/layout/PageContent'

const ARTICLE = findArticle('/home/news/87-news-2019-01-01')

export const title = `ПІБ МНТУ - Полтавський інститут бізнесу - ${ARTICLE.title}`

export default () => {
  return (
    <PageContent hasSidebar={true}>
      <div>
        <ArticleHeader {...ARTICLE} level={1} />
        <p>Шановні студенти!</p>
        <p>Надаємо загальну інформацію щодо ЗНО-2019.</p>
        <p>
          <HighlightLink href="/media/docs/news/news-2019-01-01/ЗНО-2019.pdf">
            Порядок проведення ЗНО-2019
          </HighlightLink>
        </p>
        <p>Корисні посилання:</p>
        <ul className="list-dots">
          <li>
            <a
              href="/media/docs/news/news-2019-01-01/прес-реліз.pdf"
              className="gold external link-row"
              target="_blank"
            >
              Прес-реліз
            </a>
          </li>
          <li>
            <a
              href="http://testportal.gov.ua"
              className="gold external link-row"
              target="_blank"
            >
              Український центр оцінювання якості освіти
            </a>
          </li>
          <li>
            <a
              href="https://zno-kharkiv.org.ua"
              className="gold external link-row"
              target="_blank"
            >
              Харківський регіональний центр оцінювання якості
            </a>
          </li>
        </ul>
      </div>
    </PageContent>
  )
}
