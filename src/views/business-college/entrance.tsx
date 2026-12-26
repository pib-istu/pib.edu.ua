import {
  AdmissionChoice,
  AdmissionChoiceGroup,
  AdmissionChoices,
} from 'components/admission/AdmissionChoices'
import { AdmissionDetails } from 'components/admission/AdmissionDetails'
import {
  AdmissionDocuments,
  HealthExemption,
  PersonalDocumentsNote,
} from 'components/admission/AdmissionDocuments'
import { AdmissionIntro } from 'components/admission/AdmissionIntro'
import { AdmissionSection } from 'components/admission/AdmissionSection'
import { AdmissionSectionFooter } from 'components/admission/AdmissionSectionFooter'
import { AdmissionStepHeader } from 'components/admission/AdmissionStep'
import { AdmissionTerms } from 'components/admission/AdmissionTerms'
import { AdmissionText } from 'components/admission/AdmissionText'
import { RelatedCourses } from 'components/admission/RelatedCourses'
import relatedCourses from 'components/admission/relatedCourses.module.scss'
import { PageHeading } from 'components/PageHeading'
import { PageContent } from 'components/layout/PageContent'
import styles from './entrance.module.scss'
import { ENTRANCE_RELATED_COURSES } from './entranceRelatedCourses'

export const title =
  'ПІБ МНТУ - Полтавський інститут бізнесу - Вступ до коледжу'

const RULES = [
  {
    href: '/media/docs/Правила прийому ПБК ПІБ МНТУ 2022.pdf',
    title: 'Правила прийому ПБК МНТУ',
  },
]

export default () => {
  return (
    <PageContent hasSidebar={true}>
      <PageHeading>Вступ до коледжу </PageHeading>
      <AdmissionIntro>
        На даній сторінці ви зможете знайти детальну інформацію щодо вступу до
        Полтавського бізнес-коледжу, а саме: умови вступу, перелік документів,
        перелік предметів, з яких подаються сертифікати та іншу важливу для вас
        інформацію.
      </AdmissionIntro>
      <AdmissionChoiceGroup>
        <AdmissionStepHeader
          number={1}
          title="Будь ласка, вкажіть, випускником якого навчального закладу Ви є:"
        />
        <AdmissionChoices>
          <AdmissionChoice sectionId="entrance-item1">
            <b> Випускник 9 класу</b>{' '}
            <small className={styles.education}>
              з&nbsp;базовою загальною середньою освітою
            </small>
          </AdmissionChoice>
          <AdmissionChoice sectionId="entrance-item2">
            <b>Випускник 11 класу</b>{' '}
            <small className={styles.education}>
              з&nbsp;повною загальною середньою освітою
            </small>
          </AdmissionChoice>
          <AdmissionChoice
            sectionId="entrance-item3"
            note="для продовження навчання за спорідненими спеціальностями"
          >
            <b>Випускник ПТНЗ</b>{' '}
            <small className={styles.education}>
              з&nbsp;дипломом кваліфікованого робітника
            </small>
          </AdmissionChoice>
        </AdmissionChoices>
        <AdmissionSection id="entrance-item1">
          <AdmissionTerms>
            {/* Prettier would join the space with the text, and the bold part would move by half a pixel */}
            {/* prettier-ignore */}
            <AdmissionText>
            Особи які здобули базову загальну середню освіту і бажають вступити
            до Полтавського бізнес-коледжу{' '}<b>здають вступні випробування</b>:
          </AdmissionText>
            <table className={styles.table}>
              <tbody>
                <tr className={styles.header}>
                  <td className={styles.course}>Спеціальність</td>
                  <td className={styles.exam}>Вступні іспити</td>
                </tr>
                <tr className={styles.odd}>
                  <td rowSpan={2} className={styles.course}>
                    Бухгалтерський облік
                  </td>
                  <td className={styles.exam}>1. Українська мова (диктант)</td>
                </tr>
                <tr className={styles.odd}>
                  <td className={styles.exam}>2. Історія України</td>
                </tr>
                <tr className={styles.even}>
                  <td rowSpan={2} className={styles.course}>
                    Розробка програмного забезпечення
                  </td>
                  <td className={styles.exam}>1. Українська мова (диктант)</td>
                </tr>
                <tr className={styles.even}>
                  <td className={styles.exam}>2. Математика</td>
                </tr>
                <tr className={styles.odd}>
                  <td rowSpan={2} className={styles.course}>
                    Фізичне виховання
                  </td>
                  <td className={styles.exam}>1. Українська мова (диктант)</td>
                </tr>
                <tr className={styles.odd}>
                  <td className={styles.exam}>2. Творчий конкурс</td>
                </tr>
                <tr className={styles.even}>
                  <td rowSpan={4} className={styles.course}>
                    Організація виробництва
                  </td>
                  <td className={styles.exam}>1. Українська мова (диктант)</td>
                </tr>
                <tr className={styles.even}>
                  <td className={styles.exam}>2. Математика</td>
                </tr>
              </tbody>
            </table>
          </AdmissionTerms>
          <AdmissionDocuments>
            <ul className={`list-dashes ${styles.documents}`}>
              <li>
                – Заяву на ім'я директора із зазначенням обраної спеціальності
                <br />
                <span className="desktop-only">&nbsp;&nbsp;&nbsp;&nbsp;</span>
                <span className="italic">
                  (заповнюється безпосередньо в приймальній комісії)
                </span>
              </li>
              <li>– 6 фотокарток 3х4</li>
              <li>– Свідоцтво про народження (дві копії)</li>
              <li>– Ідентифікаційний номер (дві копії)</li>
              <li>– Документ про освіту з додатком (оригінал та копія)</li>
            </ul>
          </AdmissionDocuments>
          <AdmissionSectionFooter rules={RULES} />
        </AdmissionSection>
        <AdmissionSection id="entrance-item2">
          <AdmissionTerms>
            <AdmissionText>
              Особи, які здобули повну загальну середню освіту і бажають
              вступити до Полтавського бізнес-коледжу:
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
                  поступають за результатами вступних іспитів з конкурсних
                  предметів в МНТУ
                </span>
              </AdmissionText>
            </div>
            {/* Like above, the space has to be separate */}
            {/* prettier-ignore */}
            <AdmissionText hasGap>
            Вступники мають право подавати сертифікат зовнішнього незалежного
            оцінювання, виданий у{' '}<span className="bold">2015</span> році.
          </AdmissionText>
          </AdmissionTerms>
          <AdmissionDocuments>
            <ul className={`list-dashes ${styles.documents}`}>
              <li>
                – Заяву на ім'я директора із зазначенням обраної спеціальності
                <br />
                <span className="desktop-only">&nbsp;&nbsp;&nbsp;&nbsp;</span>
                <span className="italic">
                  (заповнюється безпосередньо в приймальній комісії)
                </span>
              </li>
              <li>– 6 фотокарток 3х4</li>
              <li>– Паспорт (дві копії 1, 2, 11 стор.)</li>
              <li>– Ідентифікаційний номер (дві копії)</li>
              <li>– Копію військового квитка (приписного свідоцтва)</li>
              <li>– Документ про освіту з додатком (оригінал та копія)</li>
              <li>– Сертифікат Українського центру оцінювання якості освіти</li>
            </ul>
            <PersonalDocumentsNote />
            <HealthExemption />
          </AdmissionDocuments>
          <AdmissionSectionFooter rules={RULES} />
        </AdmissionSection>
        <AdmissionSection id="entrance-item3">
          <AdmissionTerms>
            <AdmissionText>
              Випускники професійно-технічних навчальних закладів, які бажають
              продовжити навчання за спорідненими професіями в Полтавському
              бізнес-коледжі, зараховуються за результатами{' '}
              <b>фахового вступного випробування</b>.
            </AdmissionText>
            <AdmissionDetails
              id="entrance-spec"
              title="Споріднені професії кваліфікованого робітника"
            >
              <p className={`italic ${relatedCourses.intro}`}>
                Перелік спеціальностей для прийому на навчання на перший (зі
                скороченим терміном навчання) або другий курс (з нормативним
                терміном навчання на вакантні місця) осіб, які здобули
                освітньо-кваліфікаційний рівень кваліфікованого робітника, для
                здобуття освітньо-кваліфікаційного рівня молодшого спеціаліста
                за спорідненою спеціальністю:
              </p>
              <RelatedCourses {...ENTRANCE_RELATED_COURSES} hasTrailingSpace />
              <p className={relatedCourses.footnote}>
                * Інформація подана згідно з Правилами прийому до Полтавського
                бізнес-коледжу ПВНЗ «Міжнародний науково-технічний університет
                імені академіка Юрія Бугая» в 2015 році
              </p>
            </AdmissionDetails>
          </AdmissionTerms>
          <AdmissionDocuments>
            <ul className={`list-dashes ${styles.documents}`}>
              <li>
                – Заяву на ім'я директора із зазначенням обраної спеціальності
                <br />
                <span className="desktop-only">&nbsp;&nbsp;&nbsp;&nbsp;</span>
                <span className="italic">
                  (заповнюється безпосередньо в приймальній комісії)
                </span>
              </li>
              <li>– 6 фотокарток 3х4</li>
              <li>– Паспорт (дві копії 1, 2, 11 стор.)</li>
              <li>– Ідентифікаційний номер (дві копії)</li>
              <li>– Копію військового квитка (приписного свідоцтва)</li>
              <li>– Документ про освіту з додатком (оригінал та копія)</li>
            </ul>
            <PersonalDocumentsNote />
          </AdmissionDocuments>
          <AdmissionSectionFooter rules={RULES} />
        </AdmissionSection>
      </AdmissionChoiceGroup>
    </PageContent>
  )
}
