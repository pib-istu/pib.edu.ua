import { PageHeading } from 'components/PageHeading'
import { PageContent } from 'components/layout/PageContent'
import { Schedule } from 'components/Schedule'

export const title = 'ПІБ МНТУ - Полтавський інститут бізнесу - Розклад занять'

export default () => {
  return (
    <PageContent hasSidebar={true}>
      <PageHeading>Розклад занять </PageHeading>
      <p>
        Тут Ви можете завжди знайти останній розклад занять для Вашого курсу
      </p>
      <h2>Розклад занять:</h2>

      <Schedule />
      <p hidden data-shown-without-script>
        Щоб дізнатися розклад,{' '}
        <a className="gold" href="/contact/">
          зв’яжіться з нами
        </a>
        .
      </p>
    </PageContent>
  )
}
