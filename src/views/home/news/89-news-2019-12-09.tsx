import { HighlightLink } from 'components/HighlightLink'
import { ArticleHeader } from 'components/ArticleHeader'
import { PageContent } from 'components/layout/PageContent'

export const title = 'ПІБ МНТУ - Полтавський інститут Бізнесу - Пробне ЗНО-2020'

export default () => {
  return (
    <PageContent shouldShowSidebar={true}>
      <div>
        <ArticleHeader
          date="09.12.2019"
          title="Пробне ЗНО-2020"
          href="/home/news/89-news-2019-12-09"
          level={1}
        />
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
