import type { FC } from 'react'

import {
  DocumentList,
  AdmissionDocuments,
  PersonalDocumentsNote,
} from '../AdmissionDocuments'
import { AdmissionExemptions } from '../AdmissionExemptions'
import { AdmissionSection } from '../AdmissionSection'
import { AdmissionSectionFooter } from '../AdmissionSectionFooter'
import { AdmissionTerms } from '../AdmissionTerms'
import { AdmissionText } from '../AdmissionText'

/** For graduates of universities, which the page calls institutions of accreditation levels III–IV */
export const UniversityGraduatesSection: FC = () => {
  return (
    <AdmissionSection id="entrance-item2">
      <AdmissionTerms>
        <AdmissionText>
          ПІБ МНТУ приймає на третій курс осіб, які здобули базову або повну
          вищу освіту, для здобуття ступеня бакалавра за іншим напрямом
          підготовки у межах вакантних місць ліцензованого обсягу.
        </AdmissionText>
        <AdmissionText>
          Випускники вищих навчальних закладів III-IV рівня акредитації, які
          бажають навчатись в ПІБ МНТУ, зараховуються за результатами{' '}
          <span className="bold">фахового вступного випробування</span>.
        </AdmissionText>
        <AdmissionText hasGap>
          Звертаємо Вашу увагу на те, що законодавством України певним
          категоріям громадян надано право на{' '}
          <span className="bold italic">зарахування поза конкурсом</span>.
        </AdmissionText>
        <AdmissionExemptions id="entrance-comp2" />
      </AdmissionTerms>
      <AdmissionDocuments>
        <DocumentList>
          <li>
            Заяву на ім'я ректора із зазначенням обраної спеціальності та форми
            навчання
            <br />
            <span className="desktop-only">&nbsp;&nbsp;&nbsp;&nbsp;</span>
            <span className="italic">
              (заповнюється безпосередньо в приймальній комісії)
            </span>
          </li>
          <li>6 фотокарток 3х4</li>
          <li>Паспорт (дві копії 1, 2, 11 стор.)</li>
          <li>Ідентифікаційний номер (дві копії)</li>
          <li>Копію військового квитка (приписного свідоцтва)</li>
          <li>Документ про освіту з додатком (оригінал та копія)</li>
        </DocumentList>
        <PersonalDocumentsNote />
      </AdmissionDocuments>

      <AdmissionSectionFooter />
    </AdmissionSection>
  )
}
