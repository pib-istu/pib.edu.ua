import { ArticleHeader } from 'components/ArticleHeader'
import { findArticle } from 'components/articles'
import { PageContent } from 'components/layout/PageContent'

const ARTICLE = findArticle('/home/news/88-news-2019-07-01')

export const title = `ПІБ МНТУ - Полтавський інститут бізнесу - ${ARTICLE.title}`

export default () => {
  return (
    <PageContent hasSidebar={true}>
      <div>
        <ArticleHeader {...ARTICLE} level={1} />
        <p>
          З 24 по 26 червня 2019 року у Полтавському бізнес-коледжі Приватного
          вищого навчального закладу «Міжнародний науково-технічний університет
          імені академіка Юрія Бугая» працювала експертна комісія Міністерства
          освіти і науки України (наказ №906-л від 18.06.2019р.) з метою
          проведення первинної акредитаційної експертизи за
          освітньо-кваліфікаційним рівнем «молодший спеціаліст» за
          освітньо-професійною програмою «Фізичне виховання та реабілітація» зі
          спеціальності 017 «Фізична культура і спорт».
        </p>
        <p>
          За підсумками роботи експертна комісія зробила висновок про можливість
          акредитації.
        </p>
        <p>
          <a
            href="/media/docs/news/news-2019-07-01/Висновок-експертної-комісії-2019-Фізічне-виховання-та-реабілітація.pdf"
            className="gold external link-row"
            target="_blank"
          >
            Переглянути висновок експертної комісії
          </a>
        </p>
      </div>
    </PageContent>
  )
}
