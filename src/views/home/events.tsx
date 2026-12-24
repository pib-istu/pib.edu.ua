import { ArticleHeader } from 'components/ArticleHeader'
import { PageHeader } from 'components/PageHeader'
import { WithSidebar } from 'components/layout/WithSidebar'

export const title = 'ПІБ МНТУ - Полтавський інститут Бізнесу - Розклад подій'

export default () => {
  return (
    <WithSidebar shouldShowSidebar={true}>
      <div>
        <PageHeader>Розклад подій </PageHeader>

        <ArticleHeader
          date="11.12.2013"
          title="Конференція на тему «Сучасні тенденції розвитку українського суспільства в ХXІ столітті: погляд молоді»"
          href="/home/events/70-event-2013-12-11"
        />
        <ArticleHeader
          date="28.10.2013"
          title="Тиждень іноземної мови"
          href="/home/events/71-event-2013-10-28"
        />
      </div>
    </WithSidebar>
  )
}
