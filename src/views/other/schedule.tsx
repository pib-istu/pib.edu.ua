import { PageHeader } from 'components/PageHeader'
import { WithSidebar } from 'components/layout/WithSidebar'
import Schedule from 'components/Schedule'

export const title = 'ПІБ МНТУ - Полтавський інститут Бізнесу - Розклад занять'

export default () => {
  return (
    <WithSidebar shouldShowSidebar={true}>
      <PageHeader>Розклад занять </PageHeader>
      <p>
        Тут Ви можете завжди знайти останній розклад занять для Вашого курсу
      </p>
      <h2>Розклад занять:</h2>

      <Schedule />
    </WithSidebar>
  )
}
