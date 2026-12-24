import { WithSidebar } from 'components/layout/WithSidebar'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Нічого не знайдено'

export default () => (
  <WithSidebar shouldShowSidebar={false}>
    <h1 style={{ textAlign: 'center' }}>
      404 — нічого не знайдено <span aria-hidden>😞</span>
    </h1>
  </WithSidebar>
)
