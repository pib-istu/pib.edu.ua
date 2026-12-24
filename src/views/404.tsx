import { PageContent } from 'components/layout/PageContent'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Нічого не знайдено'

export default () => (
  <PageContent shouldShowSidebar={false}>
    <h1 style={{ textAlign: 'center' }}>
      404 — нічого не знайдено <span aria-hidden>😞</span>
    </h1>
  </PageContent>
)
