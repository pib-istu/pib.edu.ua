import { PageHeading } from 'components/PageHeading'
import {
  AdmissionChoice,
  AdmissionChoiceGroup,
  AdmissionChoices,
} from 'components/admission/AdmissionChoices'
import { AdmissionIntro } from 'components/admission/AdmissionIntro'
import { AdmissionStepHeader } from 'components/admission/AdmissionStep'
import { SchoolGraduatesSection } from 'components/admission/institute/SchoolGraduatesSection'
import { CollegeGraduatesSection } from 'components/admission/institute/CollegeGraduatesSection'
import { UniversityGraduatesSection } from 'components/admission/institute/UniversityGraduatesSection'
import { PageContent } from 'components/layout/PageContent'

export const title =
  'ПІБ МНТУ - Полтавський інститут бізнесу - Вступ до ПІБ МНТУ'

export default () => {
  return (
    <PageContent hasSidebar={true}>
      <PageHeading>Вступ до ПІБ МНТУ </PageHeading>
      <AdmissionIntro>
        На даній сторінці ви зможете знайти детальну інформацію щодо вступу до
        ПІБ МНТУ, а саме: умови вступу, перелік документів, перелік предметів, з
        яких подаються сертифікати та іншу важливу для вас інформацію.
      </AdmissionIntro>
      <AdmissionChoiceGroup>
        <AdmissionStepHeader
          number={1}
          title="Будь ласка, вкажіть, випускником якого навчального закладу Ви є:"
        />
        <AdmissionChoices>
          <AdmissionChoice sectionId="entrance-item1">
            <b>Середніх загальноосвітніх навчальних закладів</b>
          </AdmissionChoice>
          <AdmissionChoice
            sectionId="entrance-item3"
            note="для продовження навчання за спорідненими спеціальностями"
          >
            Вищих навчальних закладів <b>І-ІІ рівня акредитації</b>
          </AdmissionChoice>
          <AdmissionChoice sectionId="entrance-item2">
            Вищих навчальних закладів <b>III-IV рівня акредитації</b>
          </AdmissionChoice>
        </AdmissionChoices>

        <SchoolGraduatesSection />
        <CollegeGraduatesSection />
        <UniversityGraduatesSection />
      </AdmissionChoiceGroup>
    </PageContent>
  )
}
