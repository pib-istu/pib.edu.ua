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
import { CourseWithCode } from '../CourseWithCode'
import styles from '../relatedCourses.module.scss'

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
          <table className={styles.table}>
            <tbody>
              <tr className={styles.header}>
                <td className={styles.headerCell} colSpan={2}>
                  Споріднені спеціальності освітньо-кваліфікаційного рівня
                  молодшого спеціаліста
                </td>
                <td className={styles.headerCell}>
                  Напрями підготовки освітньо-кваліфікаційного рівня бакалавра
                </td>
                <td className={styles.headerCell}>Курс</td>
                <td className={styles.headerCell}>
                  Термін навчання
                  <br />
                  <span className={styles.studyForms}>
                    (денна&nbsp;форма)
                    <br />
                    (заочна&nbsp;форма)
                  </span>
                </td>
              </tr>
              <tr>
                <td colSpan={6} className={styles.spacer} />
              </tr>
              <tr>
                <td className={`${styles.course} ${styles.isFirst}`}>
                  <CourseWithCode code="5.01020101">
                    Фізичне виховання
                  </CourseWithCode>
                </td>
                <td rowSpan={3} className={styles.arrow}>
                  &nbsp;&nbsp;&nbsp;&nbsp;
                </td>
                <td className={styles.nextCourse} rowSpan={3}>
                  <CourseWithCode code="6.010203">
                    Здоров'я людини
                  </CourseWithCode>
                </td>
                <td rowSpan={3} className="center">
                  2
                </td>
                <td rowSpan={3} className="center">
                  3 (3,5)
                  <br />2 (2,5)
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.12010102">
                    Сестринська справа
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={`${styles.course} ${styles.isLast}`}>
                  <CourseWithCode code="5.12010101">
                    Лікувальна справа
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={`${styles.course} ${styles.isLast}`}>
                  <CourseWithCode code="5.1210105">
                    Акушерська справа
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td colSpan={6} className={styles.spacer} />
              </tr>
              <tr>
                <td className={`${styles.course} ${styles.isFirst}`}>
                  <CourseWithCode code="5.03050401">
                    Економіка підприємства
                  </CourseWithCode>
                </td>
                <td rowSpan={10} className={styles.arrow}>
                  &nbsp;&nbsp;&nbsp;&nbsp;
                </td>
                <td className={styles.nextCourse} rowSpan={10}>
                  <CourseWithCode code="6.030503">
                    Міжнародна економіка
                  </CourseWithCode>
                  <CourseWithCode code="6.030508">
                    Фінанси і кредит
                  </CourseWithCode>
                  <CourseWithCode code="6.030509">Облік і аудит</CourseWithCode>
                </td>
                <td rowSpan={10} className="center">
                  2
                </td>
                <td rowSpan={10} className="center">
                  3 (3,5)
                  <br />2 (2,5)
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.03050601">
                    Прикладна статистика
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.03050201">
                    Інформаційна діяльність підприємства
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.03050801">
                    Фінанси і кредит
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.03050701">
                    Маркетингова діяльність
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.03050802">
                    Бухгалтерський облік
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.03051001">
                    Товарознавство та комерційна діяльність
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.03050702">
                    Комерційна діяльність
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.03051002">
                    Організація заготівель і товарознавство с/г продукції
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={`${styles.course} ${styles.isLast}`}>
                  <CourseWithCode code="5.03050802">
                    Оціночна діяльність
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td colSpan={6} className={styles.spacer} />
              </tr>
              <tr>
                <td className={`${styles.course} ${styles.isFirst}`}>
                  <CourseWithCode code="5.03040101">
                    Правознавство
                  </CourseWithCode>
                </td>
                <td rowSpan={2} className={styles.arrow}>
                  &nbsp;&nbsp;&nbsp;&nbsp;
                </td>
                <td className={styles.nextCourse} rowSpan={2}>
                  <CourseWithCode code="6.030401">Правознавство</CourseWithCode>
                </td>
                <td rowSpan={2} className="center">
                  2
                </td>
                <td rowSpan={2} className="center">
                  3 (3,5)
                  <br />2 (2,5)
                </td>
              </tr>
              <tr>
                <td className={`${styles.course} ${styles.isLast}`}>
                  <CourseWithCode code="5.03040102">
                    Правоохоронна діяльність
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td colSpan={6} className={styles.spacer} />
              </tr>
              <tr>
                <td className={`${styles.course} ${styles.isFirst}`}>
                  <CourseWithCode code="5.03060101">
                    Організація виробництва
                  </CourseWithCode>
                </td>
                <td rowSpan={2} className={styles.arrow}>
                  &nbsp;&nbsp;&nbsp;&nbsp;
                </td>
                <td className={styles.nextCourse} rowSpan={2}>
                  <CourseWithCode code="6.030601">Менеджмент</CourseWithCode>
                </td>
                <td rowSpan={2} className="center">
                  2
                </td>
                <td rowSpan={2} className="center">
                  3 (3,5)
                  <br />2 (2,5)
                </td>
              </tr>
              <tr>
                <td className={`${styles.course} ${styles.isLast}`}>
                  <CourseWithCode code="5.03060102">
                    Організація обслуговування на транспорті
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td colSpan={6} className={styles.spacer} />
              </tr>
              <tr>
                <td className={`${styles.course} ${styles.isFirst}`}>
                  <CourseWithCode code="5.04010101">
                    Аналітичний контроль якості хімічних сполук
                  </CourseWithCode>
                </td>
                <td rowSpan={10} className={styles.arrow}>
                  &nbsp;&nbsp;&nbsp;&nbsp;
                </td>
                <td className={styles.nextCourse} rowSpan={10}>
                  <CourseWithCode code="6.040106">
                    Екологія, охорона навколишнього середовища та збалансоване
                    природокористування
                  </CourseWithCode>
                </td>
                <td rowSpan={10} className="center">
                  2
                </td>
                <td rowSpan={10} className="center">
                  3 (3,5)
                  <br />2 (2,5)
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.04010301">
                    Пошук та розвідка геологічними методами
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.04010302">
                    Пошук та розвідка геофізичними методами
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.04010303">
                    Пошук та розвідка гідрогеологічними та
                    інженерно-геологічними методами
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.04010304">
                    Розвідування нафтових та газових родовищ
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.04010501">
                    Метеорологічні та гідрологічні спостереження
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.04010502">
                    Експлуатація та обслуговування гідрометеорологічних
                    вимірювальних систем
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.04010503">
                    Експлуатація метеорологічних радіолокаційних станцій
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.04010602">
                    Прикладна екологія
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={`${styles.course} ${styles.isLast}`}>
                  <CourseWithCode code="5.04010601">
                    Експлуатація апаратури контролю навколишнього природного
                    середовища
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td colSpan={6} className={styles.spacer} />
              </tr>
              <tr>
                <td className={`${styles.course} ${styles.isFirst}`}>
                  <CourseWithCode code="5.05010101">
                    Обслуговування програмних систем і комплексів
                  </CourseWithCode>
                </td>
                <td rowSpan={4} className={styles.arrow}>
                  &nbsp;&nbsp;&nbsp;&nbsp;
                </td>
                <td className={styles.nextCourse} rowSpan={4}>
                  <CourseWithCode code="6.050101">
                    Комп’ютерні науки
                  </CourseWithCode>
                  6.050103 Програмна інженерія
                </td>
                <td rowSpan={4} className="center">
                  2
                </td>
                <td rowSpan={4} className="center">
                  3 (3,5)
                  <br />2 (2,5)
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.05010102">
                    Обслуговування систем баз даних і знань
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.05010201">
                    Обслуговування ком’ютерних систем і мереж
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={`${styles.course} ${styles.isLast}`}>
                  <CourseWithCode code="5.05010301">
                    Розробка програмного забезпечення
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td colSpan={6} className={styles.spacer} />
              </tr>
              <tr>
                <td className={`${styles.course} ${styles.isFirst}`}>
                  <CourseWithCode code="5.05030101">
                    Відкрита розробка корисних копалин
                  </CourseWithCode>
                </td>
                <td rowSpan={13} className={styles.arrow}>
                  &nbsp;&nbsp;&nbsp;&nbsp;
                </td>
                <td className={styles.nextCourse} rowSpan={13}>
                  <CourseWithCode code="6.050304">
                    Нафтогазова справа
                  </CourseWithCode>
                </td>
                <td rowSpan={13} className="center">
                  2
                </td>
                <td rowSpan={13} className="center">
                  3 (3,5)
                  <br />2 (2,5)
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.05030102">
                    Підземна розробка корисних копалин
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.05030103">
                    Експлуатація та ремонт гірничого електромеханічного
                    обладнання та автоматичних пристроїв
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.05030104">
                    Шахтне і підземне будівництво
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.05030105">
                    Маркшейдерська справа
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.05030201">
                    Механізація та автоматизація торфового виробництва
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.05030301">
                    Збагачення корисних копалин
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.05030302">
                    Обробка природного каменю
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.05030401">
                    Експлуатація нафтових і газових свердловин
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.05030402">
                    Випробування свердловин на нафту і газ
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.05030403">
                    Експлуатація газонафтопроводів і газонафтосховищ
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.05030106">
                    Буріння свердловин
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={`${styles.course} ${styles.isLast}`}>
                  <CourseWithCode code="5.05030404">
                    Обслуговування і ремонт обладнання нафтових і газових
                    промислів
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td colSpan={6} className={styles.spacer} />
              </tr>
              <tr>
                <td className={`${styles.course} ${styles.isFirst}`}>
                  <CourseWithCode code="5.05090101">
                    Конструювання, виробництво та технічне обслуговування
                    радіотехнічних пристроїв
                  </CourseWithCode>
                </td>
                <td rowSpan={15} className={styles.arrow}>
                  &nbsp;&nbsp;&nbsp;&nbsp;
                </td>
                <td className={styles.nextCourse} rowSpan={15}>
                  <CourseWithCode code="6.050902">
                    Радіоелектронні апарати
                  </CourseWithCode>
                </td>
                <td rowSpan={15} className="center">
                  2
                </td>
                <td rowSpan={15} className="center">
                  3 (3,5)
                  <br />2 (2,5)
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.05090102">
                    Технічна експлуатація радіоелектронного устаткування
                    повітряних суден
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.05090103">
                    Технічна експлуатація наземних засобів радіоелектронного
                    забезпечення польотів
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.05090104">
                    Експлуатація радіотехнічних систем та пристроїв
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.05090201">
                    Виробництво, обслуговування та ремонт електронної побутової
                    апаратури
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.05090301">
                    Монтаж, обслуговування і ремонт станційного обладнання
                    електрозв'язку
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.05090302">
                    Технічне обслуговування і ремонт апаратури зв'язку та
                    оргтехніки
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.05090303">
                    Монтаж, обслуговування і ремонт обладнання лінійних споруд
                    електрозв'язку та абонентських пристроїв
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.05090104">
                    Виробництво апаратури автоматичного електрозв’язку
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.05090305">
                    Обслуговування обладнання підприємств зв’язку
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.05090300">
                    Монтаж, технічне обслуговування і ремонт обладнання
                    радіозв’язку, радіомовлення та телебачення
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.05090307">
                    Монтаж, обслуговування і ремонт систем зв’язку рухомої
                    служби
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.05090308">
                    Монтаж, обслуговування та експлуатація апаратних засобів
                    інформатизації
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={styles.course}>
                  <CourseWithCode code="5.05090401">
                    Організація та експлуатація поштового зв’язку
                  </CourseWithCode>
                </td>
              </tr>
              <tr>
                <td className={`${styles.course} ${styles.isLast}`}>
                  <CourseWithCode code="5.05090402">
                    Монтаж, обслуговування і ремонт засобів механізації та
                    автоматизації підприємств поштового зв’язку
                  </CourseWithCode>
                </td>
              </tr>
            </tbody>
          </table>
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
      </AdmissionDocuments>

      <AdmissionSectionFooter />
    </AdmissionSection>
  )
}
