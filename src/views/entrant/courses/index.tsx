import { PageHeading } from 'components/PageHeading'
import { PageContent } from 'components/layout/PageContent'
import { CourseActions } from 'components/courses/CourseActions'
import { InstituteCourseList } from 'components/courses/InstituteCourseList'
import { ApplyBanner } from 'components/ApplyBanner'

export const title = 'ПІБ МНТУ - Полтавський інститут Бізнесу - Спеціальності'

export default () => {
  return (
    <PageContent shouldShowSidebar={false}>
      <PageHeading>Спеціальності</PageHeading>

      <InstituteCourseList />

      <CourseActions />
      <ApplyBanner isFullSize />
    </PageContent>
  )
}
