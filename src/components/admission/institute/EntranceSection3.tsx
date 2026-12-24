import type { FC } from 'react'

import {
  DocumentList,
  EntranceDocuments,
  PersonalDocumentsNote,
} from '../EntranceDocuments'
import { EntranceExemptions } from '../EntranceExemptions'
import { EntranceSection } from '../EntranceSection'
import { EntranceSectionFooter } from '../EntranceSectionFooter'
import { EntranceTerms } from '../EntranceTerms'

export const EntranceSection3: FC = () => {
  return (
    <EntranceSection id="entrance-item2">
      <EntranceTerms>
        <p>
          ПІБ МНТУ приймає на третій курс осіб, які здобули базову або повну
          вищу освіту, для здобуття ступеня бакалавра за іншим напрямом
          підготовки у межах вакантних місць ліцензованого обсягу.
        </p>
        <p>
          Випускники вищих навчальних закладів IIІ-ІV рівня акредитації, які
          бажають навчатись в ПІБ МНТУ, зараховуються за результатами{' '}
          <span className="bold">фахового вступного випробування</span>.
        </p>
        <p style={{ paddingTop: '15px' }}>
          Звертаємо Вашу увагу на те, що законодавством України певним
          категоріям громадян надано право на{' '}
          <span className="bold italic">зарахування поза конкурсом</span>.
        </p>
        <EntranceExemptions id="entrance-comp2" />
      </EntranceTerms>
      <EntranceDocuments>
        <DocumentList>
          <li>
            Заяву на ім'я ректора із зазначенням обраної спеціальності та форми
            навчання
            <br />
            &nbsp;&nbsp;&nbsp;&nbsp;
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
      </EntranceDocuments>

      <EntranceSectionFooter />
    </EntranceSection>
  )
}
