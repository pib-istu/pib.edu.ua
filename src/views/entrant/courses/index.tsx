import { PageHeader } from 'components/PageHeader'
import { WithSidebar } from 'components/WithSidebar'
import ReadyBanner2 from 'components/ReadyBanner2'
import Courses from 'components/Courses'
import ReadyBanner from 'components/ReadyBanner'

export const title = 'ПІБ МНТУ - Полтавський інститут Бізнесу - Спеціальності'

export default () => {
  return (
    <WithSidebar shouldShowSidebar={false}>
      <PageHeader>Спеціальності</PageHeader>

      <Courses />

      <ReadyBanner2 />
      <ReadyBanner isFullSize />
    </WithSidebar>
  )
}
