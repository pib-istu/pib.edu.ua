import { ArticleHeader } from 'components/ArticleHeader'
import { findArticle } from 'components/articles'
import { PageContent } from 'components/layout/PageContent'

const ARTICLE = findArticle('/home/news/84-news-2017-05-18')

export const title = `ПІБ МНТУ - Полтавський інститут бізнесу - ${ARTICLE.title}`

export default () => {
  return (
    <PageContent hasSidebar={true}>
      <div>
        <ArticleHeader {...ARTICLE} level={1} />
        <p>
          18 травня 2017 року в Полтавському інституті бізнесу відбулася ХІІ
          Всеукраїнська науково-практична конференція «Актуальні проблеми
          розвитку сучасної науки», присвячена пам'яті засновника і фундатора
          Міжнародного науково-технічного університету — академіка, д.т.н.,
          професора Юрія Миколайовича Бугая.
        </p>
        <p>
          Участь у конференції взяли студенти, викладачі та провідні науковці
          відповідних галузей, за якими була організована конференція.
        </p>
        <p>
          <a
            href="/media/docs/news/news-2017-05-18/Збірник-матеріалів-конференції-ПІБ-МНТУ-2017-05-18-Актуальні-проблеми-розвитку-сучасної-науки.pdf"
            className="gold external link-row"
            target="_blank"
          >
            Завантажити збірник матеріалів конференції
          </a>
        </p>
      </div>
    </PageContent>
  )
}
