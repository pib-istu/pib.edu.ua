import { ArticleHeader } from 'components/ArticleHeader'
import { EVENTS } from 'components/articles'
import { PageHeading } from 'components/PageHeading'
import { PageContent } from 'components/layout/PageContent'

export const title = 'ПІБ МНТУ - Полтавський інститут бізнесу - Розклад подій'

export default () => {
  return (
    <PageContent hasSidebar={true}>
      <div>
        <PageHeading>Розклад подій </PageHeading>

        {EVENTS.map((article) => (
          <ArticleHeader key={article.href} {...article} />
        ))}
      </div>
    </PageContent>
  )
}
