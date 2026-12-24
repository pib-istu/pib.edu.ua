import { PageHeader } from 'components/PageHeader'
import {
  EntranceChoice,
  EntranceChoices,
} from 'components/admission/EntranceChoices'
import { EntranceIntro } from 'components/admission/EntranceIntro'
import { EntranceStepHeader } from 'components/admission/EntranceStep'
import { EntranceSection1 } from 'components/admission/institute/EntranceSection1'
import { EntranceSection2 } from 'components/admission/institute/EntranceSection2'
import { EntranceSection3 } from 'components/admission/institute/EntranceSection3'
import { WithSidebar } from 'components/layout/WithSidebar'

export const title =
  'ПІБ МНТУ - Полтавський інститут Бізнесу - Вступ до ПІБ МНТУ'

export default () => {
  return (
    <WithSidebar shouldShowSidebar={true}>
      <PageHeader>Вступ до ПІБ МНТУ </PageHeader>
      <EntranceIntro>
        На даній сторінці ви зможете знайти детальну інформацію щодо вступу до
        ПІБ МНТУ, а саме: умови вступу, перелік документів, перелік предметів, з
        яких подаються сертифікати та іншу важливу для вас інформацію.
      </EntranceIntro>
      <EntranceStepHeader
        number={1}
        title="Будь-ласка, вкажіть випускником якого навчального закладу Ви є:"
      />
      <EntranceChoices>
        <EntranceChoice sectionId="entrance-item1">
          <b>Середніх загальноосвітніх навчальних закладів</b>
        </EntranceChoice>
        <EntranceChoice
          sectionId="entrance-item3"
          note="для продовження навчання за спорідненими спеціальностями"
        >
          Вищих навчальних закладів <b>І-ІІ рівня акредитації</b>
        </EntranceChoice>
        <EntranceChoice sectionId="entrance-item2">
          Вищих навчальних закладів <b>ІІІ-ІУ рівня акредитації</b>
        </EntranceChoice>
      </EntranceChoices>

      <EntranceSection1 />
      <EntranceSection2 />
      <EntranceSection3 />
    </WithSidebar>
  )
}
