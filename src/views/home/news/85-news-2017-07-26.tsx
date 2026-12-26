import { ArticleHeader } from 'components/ArticleHeader'
import { findArticle } from 'components/articles'
import { PageContent } from 'components/layout/PageContent'

const ARTICLE = findArticle('/home/news/85-news-2017-07-26')

export const title = `ПІБ МНТУ - Полтавський інститут бізнесу - ${ARTICLE.title}`

export default () => {
  return (
    <PageContent hasSidebar={true}>
      <div>
        <ArticleHeader {...ARTICLE} level={1} />
        <p>
          В даний час у Полтавському інституті бізнесу проходить ліцензування
          спеціальності «Фізична терапія».
        </p>
        <p>
          Згідно з ліцензійними вимогами, розміщуємо висвітлені відомості про
          інформаційне та навчально-методичне забезпечення освітньої діяльності
          у сфері вищої освіти:
        </p>
        <p>
          <a
            href="/media/docs/news/news-2017-07-26/Додаток-5-до-Ліцензійних-умов--Навчально-методичне-забезепечення-спеціальності-227-Фізична-терапія-ерготерапія.pdf"
            className="gold external link-row"
            target="_blank"
          >
            Навчально-методичне забезпечення спеціальності 227 «Фізична терапія,
            ерготерапія»
          </a>
        </p>
        <p>
          <a
            href="/media/docs/news/news-2017-07-26/Додаток-6-до-Ліцензійних-умов--Інформаційне-забезпечення-спеціальності-227-Фізична-терапія-ерготерапія.pdf"
            className="gold external link-row"
            target="_blank"
          >
            Інформаційне забезпечення спеціальності 227 «Фізична терапія,
            ерготерапія»
          </a>
        </p>
      </div>
    </PageContent>
  )
}
