import { PageHeading } from 'components/PageHeading'
import { PageContent } from 'components/layout/PageContent'
import { Schedule } from 'components/Schedule'

export const title = 'ПІБ МНТУ - Полтавський інститут Бізнесу - Розклад занять'

export default () => {
  return (
    <PageContent shouldShowSidebar={true}>
      <PageHeading>Розклад занять </PageHeading>
      <p>
        Тут Ви можете завжди знайти останній розклад занять для Вашого курсу
      </p>
      <h2>Розклад занять:</h2>

      <Schedule />
    </PageContent>
  )
}
