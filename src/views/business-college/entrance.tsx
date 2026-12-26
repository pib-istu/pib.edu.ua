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
import { CourseWithCode } from 'components/admission/CourseWithCode'
import relatedCourses from 'components/admission/relatedCourses.module.scss'
import { PageHeading } from 'components/PageHeading'
import { PageContent } from 'components/layout/PageContent'
import styles from './entrance.module.scss'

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
            <ul className={styles.documents}>
              <li>
                – Заяву на ім'я директора із зазначенням обраної спеціальності
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;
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
            <ul className={styles.documents}>
              <li>
                – Заяву на ім'я директора із зазначенням обраної спеціальності
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;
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
              <table className={relatedCourses.table}>
                <tbody>
                  <tr className={relatedCourses.header}>
                    <td className={relatedCourses.headerCell} colSpan={2}>
                      Споріднені професії кваліфікованого робітника (професійні
                      назви робіт)
                    </td>
                    <td className={relatedCourses.headerCell}>
                      Спеціальності освітньо-кваліфікаційного рівня молодшого
                      спеціаліста
                    </td>
                    <td className={relatedCourses.headerCell}>Курс</td>
                    <td className={relatedCourses.headerCell}>
                      Термін навчання
                    </td>
                  </tr>
                  <tr>
                    <td colSpan={6} className={relatedCourses.spacer} />
                  </tr>
                  <tr>
                    <td
                      className={`${relatedCourses.course} ${relatedCourses.isFirst}`}
                    >
                      <CourseWithCode code="4121">
                        Обліковець з реєстрації бухгалтерських даних
                      </CourseWithCode>
                    </td>
                    <td rowSpan={27} className={relatedCourses.arrow}>
                      &nbsp;&nbsp;&nbsp;&nbsp;
                    </td>
                    <td rowSpan={27} className={relatedCourses.nextCourse}>
                      <CourseWithCode code="5.03050901">
                        Бухгалтерський облік
                      </CourseWithCode>
                    </td>
                    <td rowSpan={27} className="center">
                      2
                    </td>
                    <td rowSpan={27} className="center">
                      1 рік
                      <br />
                      10 місяців
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4121">
                        Конторський службовець
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4211">
                        Касир (на підприємстві, в установі, організації)
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4211">
                        Конторський службовець (бухгалтерія)
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4121">Нарядник</CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4121">Рахівник</CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4190">Табельник</CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4121">Таксувальник</CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4211">
                        Контролер-касир
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4211">
                        Касир торговельного залу
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="9411">Комірник</CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4211">
                        Касир багажний
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4211">
                        Касир товарний
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4121">
                        Обліковець бухгалтерських даних
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4211">
                        Касир квитковий
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4121">
                        Конторський (офісний) службовець (бухгалтерія)
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4112">
                        Оператор комп’ютерного набору
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="3432">
                        Конторський (офісний) службовець (страхування)
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4121">
                        Конторський (офісний) службовець (аудит)
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4121">
                        Конторський (офісний) службовець (каса)
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4121">
                        Конторський (офісний) службовець (розрахунок
                        собівартості)
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4122">
                        Конторський (офісний) службовець (боргові зобов’язання)
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4122">
                        Конторський (офісний) службовець (застава та іпотека)
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4122">
                        Конторський (офісний) службовець (інвестиції)
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4122">
                        Конторський (офісний) службовець (кредит)
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4122">
                        Конторський (офісний) службовець (оцінка вартості)
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td
                      className={`${relatedCourses.course} ${relatedCourses.isLast}`}
                    >
                      <CourseWithCode code="4122">
                        Конторський (офісний) службовець (статистика)
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td colSpan={6} className={relatedCourses.spacer} />
                  </tr>
                  <tr>
                    <td
                      className={`${relatedCourses.course} ${relatedCourses.isFirst}`}
                    >
                      <CourseWithCode code="6131">
                        Робітник фермерського господарства
                      </CourseWithCode>
                    </td>
                    <td rowSpan={23} className={relatedCourses.arrow}>
                      &nbsp;&nbsp;&nbsp;&nbsp;
                    </td>
                    <td rowSpan={23} className={relatedCourses.nextCourse}>
                      <CourseWithCode code="5.03060101">
                        Організація виробництва
                      </CourseWithCode>
                    </td>
                    <td rowSpan={23} className="center">
                      2
                    </td>
                    <td rowSpan={23} className="center">
                      1 рік
                      <br />
                      10 місяців
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="6131">Фермер</CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4112">
                        Оператор комп’ютерного набору
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4131">
                        Приймальник сільськогосподарської продукції та сировини
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4144">Діловод</CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4115">Секретар</CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4115">
                        Секретар керівника
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4222">Продавець</CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4222">Адміністратор</CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4222">
                        Адміністратор залу
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="5230">Продавець</CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="5220">
                        Продавець не продуктових товарів
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4222">
                        Адміністратор черговий
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="9141">
                        Консьєрж референта
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4111">Стенографіст</CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4115">
                        Секретар-стенографіст
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4115">
                        Секретар-друкарка
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4115">
                        Секретар незрячого фахівця
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4141">
                        Оброблювач інформаційного матеріалу
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4143">
                        Коректор (коригування текстів)
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4143">Кодифікатор</CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4111">Друкарка</CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td
                      className={`${relatedCourses.course} ${relatedCourses.isLast}`}
                    >
                      <CourseWithCode code="4115">
                        Асистент референта
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td colSpan={6} className={relatedCourses.spacer} />
                  </tr>
                  <tr>
                    <td
                      className={`${relatedCourses.course} ${relatedCourses.isFirst}`}
                    >
                      <CourseWithCode code="5132">
                        Молодша медична ссестра з догляду за хворими
                      </CourseWithCode>
                    </td>
                    <td rowSpan={5} className={relatedCourses.arrow}>
                      &nbsp;&nbsp;&nbsp;&nbsp;
                    </td>
                    <td rowSpan={5} className={relatedCourses.nextCourse}>
                      <CourseWithCode code="5.01020101">
                        Фізичне виховання
                      </CourseWithCode>
                    </td>
                    <td rowSpan={5} className="center">
                      2
                    </td>
                    <td rowSpan={5} className="center">
                      1 рік
                      <br />
                      10 місяців
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="5133">
                        Соціальний робітник
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="6152">
                        Інструктор із спортивного рибальства
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="5149">
                        Інструктор тиру (малокаліберного, пневматичного)
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td
                      className={`${relatedCourses.course} ${relatedCourses.isLast}`}
                    >
                      <CourseWithCode code="7129.2">
                        Ремонтувальник площинних спортивних споруд
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td colSpan={6} className={relatedCourses.spacer} />
                  </tr>
                  <tr>
                    <td
                      className={`${relatedCourses.course} ${relatedCourses.isFirst}`}
                    >
                      <CourseWithCode code="8290.2">
                        Оператор електронно-обчислювальних та обчислювальних
                        машин
                      </CourseWithCode>
                    </td>
                    <td rowSpan={13} className={relatedCourses.arrow}>
                      &nbsp;&nbsp;&nbsp;&nbsp;
                    </td>
                    <td rowSpan={13} className={relatedCourses.nextCourse}>
                      <CourseWithCode code="5.05010301">
                        Розробка програмного забезпечення
                      </CourseWithCode>
                    </td>
                    <td rowSpan={13} className="center">
                      2
                    </td>
                    <td rowSpan={13} className="center">
                      1 рік
                      <br />
                      10 місяців
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4113">
                        Оператор з обробки інформації та програмного
                        забезпечення
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4114">
                        Оператор з уведення даних в ЕОМ (ОМ)
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4112">
                        Оператор комп’ютерного набору
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4112">
                        Оператор комп’ютерної верстки
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4112">
                        Оператор інформаційно-комунікаційних мереж
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4112">
                        Оператор копіювальних та розмножувальних машин
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="7241,2">
                        Електромеханік з ремонту та обслуговування устаткування
                        інформаційних систем
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="7241">
                        Електромеханік з ремонту та обслуговування
                        лічильно-обчислювальних машин
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      Електромеханік з ремонту та обслуговування комп’ютерної
                      техніки
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4141">
                        Оброблювач інформаційного матеріалу
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td className={relatedCourses.course}>
                      <CourseWithCode code="4112">
                        Укладальник тексту
                      </CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td
                      className={`${relatedCourses.course} ${relatedCourses.isLast}`}
                    >
                      <CourseWithCode code="4112">Шифрувальник</CourseWithCode>
                    </td>
                  </tr>
                  <tr>
                    <td colSpan={6} className={relatedCourses.spacer} />
                  </tr>
                </tbody>
              </table>
              <p className={relatedCourses.footnote}>
                * Інформація подана згідно з Правилами прийому до Полтавського
                бізнес-коледжу ПВНЗ «Міжнародний науково-технічний університет
                імені академіка Юрія Бугая» в 2015 році
              </p>
            </AdmissionDetails>
          </AdmissionTerms>
          <AdmissionDocuments>
            <ul className={styles.documents}>
              <li>
                – Заяву на ім'я директора із зазначенням обраної спеціальності
                <br />
                &nbsp;&nbsp;&nbsp;&nbsp;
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
