import type { FC } from 'react'

import { AdmissionDetails } from '../AdmissionDetails'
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
import { RelatedCourses } from '../RelatedCourses'
import styles from '../relatedCourses.module.scss'
import { COLLEGE_GRADUATES_COURSES } from './collegeGraduatesCourses'

/** For graduates of colleges, which the page calls institutions of accreditation levels I–II */
export const CollegeGraduatesSection: FC = () => {
  return (
    <AdmissionSection id="entrance-item3">
      <AdmissionTerms>
        <AdmissionText>
          Випускники вищих навчальних закладів І-ІІ рівня акредитації, які
          бажають продовжити навчання за спорідненими спеціальностями в ПІБ
          МНТУ, зараховуються за результатами{' '}
          <span className="bold">фахового вступного випробування</span>.
        </AdmissionText>
        <AdmissionDetails
          id="entrance-spec"
          title="Споріднені спеціальності освітньо-кваліфікаційного рівня молодшого спеціаліста"
        >
          <p className={`italic ${styles.intro}`}>
            Даний перелік містить напрями підготовки для прийому на навчання на
            другий курс (з нормативним терміном навчання на вакантні місця)
            осіб, які здобули освітньо-кваліфікаційний рівень молодшого
            спеціаліста, для здобуття освітньо-кваліфікаційного рівня бакалавра
            за умови вступу на споріднений напрям підготовки:
          </p>
          <RelatedCourses {...COLLEGE_GRADUATES_COURSES} />
          <p className={styles.footnote}>
            * Інформація подана згідно з Правилами прийому 2014 року.
          </p>
        </AdmissionDetails>
        <p className={styles.after}>
          Звертаємо Вашу увагу на те, що законодавством України певним
          категоріям громадян надано право на{' '}
          <span className="bold italic">зарахування поза конкурсом</span>.
        </p>
        <AdmissionExemptions id="entrance-comp3" />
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
