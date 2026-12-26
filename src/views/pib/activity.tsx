import { PageHeading } from 'components/PageHeading'
import { PageContent } from 'components/layout/PageContent'

export const title =
  'ПІБ МНТУ - Полтавський інститут бізнесу - Наукова діяльність'

export default () => {
  return (
    <PageContent hasSidebar={true}>
      <PageHeading>Наукова діяльність</PageHeading>

      <br className="desktop-only" />

      <ul className="list-dots">
        <li>
          <a
            href="/media/docs/pib/activity/2020-05-21-Актуальні-проблеми-розвитку-сучасної-науки.pdf"
            className="gold external link-row"
            target="_blank"
          >
            АКТУАЛЬНІ ПРОБЛЕМИ РОЗВИТКУ СУЧАСНОЇ НАУКИ - 21 травня 2020 року
          </a>
        </li>
      </ul>
    </PageContent>
  )
}
