import { PageHeading } from 'components/PageHeading'
import { PageContent } from 'components/layout/PageContent'
import { CourseActions } from 'components/courses/CourseActions'
import { InstituteCourseList } from 'components/courses/InstituteCourseList'
import { ApplyBanner } from 'components/ApplyBanner'

export const title = 'ПІБ МНТУ - Полтавський інститут бізнесу - Спеціальності'

export default () => {
  return (
    <PageContent hasSidebar={false}>
      <PageHeading>Спеціальності</PageHeading>

      <InstituteCourseList />

      <CourseActions />
      <ApplyBanner isFullSize />
    </PageContent>
  )
}
