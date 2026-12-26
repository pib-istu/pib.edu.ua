import type { FC } from 'react'

import {
  DocumentList,
  AdmissionDocuments,
  HealthExemption,
  PersonalDocumentsNote,
} from '../AdmissionDocuments'
import { AdmissionExemptions } from '../AdmissionExemptions'
import { AdmissionSection } from '../AdmissionSection'
import { AdmissionSectionFooter } from '../AdmissionSectionFooter'
import { AdmissionTerms } from '../AdmissionTerms'
import { AdmissionText } from '../AdmissionText'

const CURRENT_YEAR = new Date().getFullYear()

/** For graduates of secondary schools */
export const SchoolGraduatesSection: FC = () => {
  return (
    <AdmissionSection id="entrance-item1">
      <AdmissionTerms>
        <AdmissionText>
          Особи, які здобули повну загальну середню освіту і бажають вступити до
          ПІБ МНТУ:
        </AdmissionText>

        <div className="center">
          <AdmissionText>
            <span className="bold">
              подають документи, що підтверджують їх право брати участь у
              конкурсі за результатами зовнішнього незалежного оцінювання
            </span>
          </AdmissionText>
        </div>
        <div className="center">
          <AdmissionText>
            <span className="italic">або</span>
          </AdmissionText>
        </div>
        <div className="center">
          {' '}
          <AdmissionText>
            <span className="bold">
              поступають за результатами вступних іспитів з конкурсних предметів
              в МНТУ
            </span>
          </AdmissionText>
        </div>
        <div className="center">
          <AdmissionText>
            <span className="italic">за власним вибором</span>.
          </AdmissionText>
        </div>

        <AdmissionText hasGap>
          Вступники мають право подавати сертифікат зовнішнього незалежного
          оцінювання, виданий у <span className="bold">{CURRENT_YEAR}</span>{' '}
          році.
        </AdmissionText>
        <AdmissionText>
          Звертаємо Вашу увагу на те, що законодавством України певним
          категоріям громадян надано право на{' '}
          <span className="bold italic">зарахування поза конкурсом</span>.
        </AdmissionText>

        <AdmissionExemptions id="entrance-comp" />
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
          <li>Сертифікат Українського центру оцінювання якості освіти</li>
        </DocumentList>

        <PersonalDocumentsNote />

        <HealthExemption />
      </AdmissionDocuments>

      <AdmissionSectionFooter />
    </AdmissionSection>
  )
}
