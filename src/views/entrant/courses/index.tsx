import { PageHeader } from 'components/PageHeader'
import { WithSidebar } from 'components/layout/WithSidebar'
import ReadyBanner2 from 'components/courses/ReadyBanner2'
import Courses from 'components/courses/Courses'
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
