import { PageHeader } from 'components/PageHeader'
import { WithSidebar } from 'components/layout/WithSidebar'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Наукова діяльність'

export default () => {
  return (
    <WithSidebar shouldShowSidebar={true}>
      <PageHeader>Наукова діяльність</PageHeader>

      <br />

      <ul className="list-dots">
        <li>
          <a
            href="/media/docs/pib/activity/2020-05-21-Актуальні-проблеми-розвитку-сучасної-науки.pdf"
            className="gold external"
            target="_blank"
          >
            АКТУАЛЬНІ ПРОБЛЕМИ РОЗВИТКУ СУЧАСНОЇ НАУКИ - 21 травня 2020 року
          </a>
        </li>
      </ul>
    </WithSidebar>
  )
}
