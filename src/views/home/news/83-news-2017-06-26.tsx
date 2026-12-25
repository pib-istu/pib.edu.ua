import { ArticleHeader } from 'components/ArticleHeader'
import { findArticle } from 'components/articles'
import { PageContent } from 'components/layout/PageContent'

const ARTICLE = findArticle('/home/news/83-news-2017-06-26')

export const title = `ПІБ МНТУ - Полтавський інститут бізнесу - ${ARTICLE.title}`

export default () => {
  return (
    <PageContent hasSidebar={true}>
      <div>
        <ArticleHeader {...ARTICLE} level={1} />
        <p>
          У Полтавському інституті бізнесу у період з 21 по 23 червня 2017 року
          працювала експертна комісія щодо акредитаційної експертизи з
          підготовки бакалаврів напряму підготовки 6.050103 «Програмна
          інженерія»
        </p>
        <p>
          За підсумками роботи експертна комісія зробила висновок про можливість
          акредитації бакалаврів напряму підготовки 6.050103 «Програмна
          інженерія».
        </p>
        <p>
          <a
            href="/media/docs/news/news-2017-06-26/Висновок-експертної-комісії-2017-06-26-Програмна-інженерія-ПІБ-МНТУ.pdf"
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
