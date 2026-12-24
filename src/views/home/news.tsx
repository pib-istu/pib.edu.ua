import { ArticleHeader } from 'components/ArticleHeader'
import { NEWS } from 'components/articles'
import { PageHeading } from 'components/PageHeading'
import { PageContent } from 'components/layout/PageContent'

export const title = 'ПІБ МНТУ - Полтавський інститут бізнесу - Новини'

export default () => {
  return (
    <PageContent hasSidebar={true}>
      <div>
        <PageHeading>Новини ПІБ МНТУ </PageHeading>

        {NEWS.map((article) => (
          <ArticleHeader key={article.href} {...article} />
        ))}
      </div>
    </PageContent>
  )
}
