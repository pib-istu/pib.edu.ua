import {
  AdmissionChoice,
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
      <AdmissionStepHeader
        number={1}
        title="Будь ласка, вкажіть, випускником якого навчального закладу Ви є:"
      />
      <AdmissionChoices>
        <AdmissionChoice sectionId="entrance-item1">
          <b> Випускник 9 класу</b>{' '}
          <small>з&nbsp;базовою загальною середньою освітою</small>
        </AdmissionChoice>
        <AdmissionChoice sectionId="entrance-item2">
          <b>Випускник 11 класу</b>{' '}
          <small>з&nbsp;повною загальною середньою освітою</small>
        </AdmissionChoice>
        <AdmissionChoice
          sectionId="entrance-item3"
          note="для продовження навчання за спорідненими спеціальностями"
        >
          <b>Випускник ПТНЗ</b>{' '}
          <small>з&nbsp;дипломом кваліфікованого робітника</small>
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
          <table style={{ border: 0 }} cellSpacing={0} cellPadding={0}>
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
            Особи, які здобули повну загальну середню освіту і бажають вступити
            до Полтавського бізнес-коледжу:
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
              здобуття освітньо-кваліфікаційного рівня молодшого спеціаліста за
              спорідненою спеціальністю:
            </p>
            <table style={{ border: 0 }} cellSpacing={0} cellPadding={0}>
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
                  <td className={relatedCourses.headerCell}>Термін навчання</td>
                </tr>
                <tr>
                  <td colSpan={6} className={relatedCourses.spacer} />
                </tr>
                <tr>
                  <td
                    className={`${relatedCourses.course} ${relatedCourses.isFirst}`}
                  >
                    <span className={relatedCourses.code}>4121</span> Обліковець
                    з реєстрації бухгалтерських даних
                  </td>
                  <td rowSpan={27} className={relatedCourses.arrow}>
                    &nbsp;&nbsp;&nbsp;&nbsp;
                  </td>
                  <td rowSpan={27} className={relatedCourses.nextCourse}>
                    <span className={relatedCourses.code}>5.03050901</span>
                    {' Бухгалтерський облік'}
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
                    <span className={relatedCourses.code}>4121</span>
                    {' Конторський службовець'}
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4211</span> Касир (на
                    підприємстві, в установі, організації)
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4211</span>
                    {' Конторський службовець (бухгалтерія)'}
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4121</span> Нарядник
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4121</span> Рахівник
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4190</span> Табельник
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4121</span>
                    {' Таксувальник'}
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4211</span>
                    {' Контролер-касир'}
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4211</span> Касир
                    торговельного залу
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>9411</span> Комірник
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4211</span> Касир
                    багажний
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4211</span> Касир
                    товарний
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4121</span> Обліковець
                    бухгалтерських даних
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4211</span> Касир
                    квитковий
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4121</span>
                    {' Конторський (офісний) службовець (бухгалтерія)'}
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4112</span> Оператор
                    комп’ютерного набору
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>3432</span>
                    {' Конторський (офісний) службовець (страхування)'}
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4121</span>
                    {' Конторський (офісний) службовець (аудит)'}
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4121</span>
                    {' Конторський (офісний) службовець (каса)'}
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4121</span>
                    {
                      ' Конторський (офісний) службовець (розрахунок собівартості)'
                    }
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4122</span>
                    {' Конторський (офісний) службовець (боргові зобов’язання)'}
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4122</span>
                    {' Конторський (офісний) службовець (застава та іпотека)'}
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4122</span>
                    {' Конторський (офісний) службовець (інвестиції)'}
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4122</span>
                    {' Конторський (офісний) службовець (кредит)'}
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4122</span>
                    {' Конторський (офісний) службовець (оцінка вартості)'}
                  </td>
                </tr>
                <tr>
                  <td
                    className={`${relatedCourses.course} ${relatedCourses.isLast}`}
                  >
                    <span className={relatedCourses.code}>4122</span>
                    {' Конторський (офісний) службовець (статистика)'}
                  </td>
                </tr>
                <tr>
                  <td colSpan={6} className={relatedCourses.spacer} />
                </tr>
                <tr>
                  <td
                    className={`${relatedCourses.course} ${relatedCourses.isFirst}`}
                  >
                    <span className={relatedCourses.code}>6131</span> Робітник
                    фермерського господарства
                  </td>
                  <td rowSpan={23} className={relatedCourses.arrow}>
                    &nbsp;&nbsp;&nbsp;&nbsp;
                  </td>
                  <td rowSpan={23} className={relatedCourses.nextCourse}>
                    <span className={relatedCourses.code}>5.03060101</span>
                    {' Організація виробництва'}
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
                    <span className={relatedCourses.code}>6131</span> Фермер
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4112</span> Оператор
                    комп’ютерного набору
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4131</span>
                    {' Приймальник сільськогосподарської продукції та сировини'}
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4144</span> Діловод
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4115</span> Секретар
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4115</span> Секретар
                    керівника
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4222</span> Продавець
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4222</span>
                    {' Адміністратор'}
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4222</span>
                    {' Адміністратор залу'}
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>5230</span> Продавець
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>5220</span> Продавець
                    не продуктових товарів
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4222</span>
                    {' Адміністратор черговий'}
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>9141</span> Консьєрж
                    референта
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4111</span>
                    {' Стенографіст'}
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4115</span>
                    {' Секретар-стенографіст'}
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4115</span>
                    {' Секретар-друкарка'}
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4115</span> Секретар
                    незрячого фахівця
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4141</span> Оброблювач
                    інформаційного матеріалу
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4143</span> Коректор
                    (коригування текстів)
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4143</span>
                    {' Кодифікатор'}
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4111</span> Друкарка
                  </td>
                </tr>
                <tr>
                  <td
                    className={`${relatedCourses.course} ${relatedCourses.isLast}`}
                  >
                    <span className={relatedCourses.code}>4115</span> Асистент
                    референта
                  </td>
                </tr>
                <tr>
                  <td colSpan={6} className={relatedCourses.spacer} />
                </tr>
                <tr>
                  <td
                    className={`${relatedCourses.course} ${relatedCourses.isFirst}`}
                  >
                    <span className={relatedCourses.code}>5132</span> Молодша
                    медична ссестра з догляду за хворими
                  </td>
                  <td rowSpan={5} className={relatedCourses.arrow}>
                    &nbsp;&nbsp;&nbsp;&nbsp;
                  </td>
                  <td rowSpan={5} className={relatedCourses.nextCourse}>
                    <span className={relatedCourses.code}>5.01020101</span>
                    {' Фізичне виховання'}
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
                    <span className={relatedCourses.code}>5133</span> Соціальний
                    робітник
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>6152</span> Інструктор
                    із спортивного рибальства
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>5149</span> Інструктор
                    тиру (малокаліберного, пневматичного)
                  </td>
                </tr>
                <tr>
                  <td
                    className={`${relatedCourses.course} ${relatedCourses.isLast}`}
                  >
                    <span className={relatedCourses.code}>7129.2</span>
                    {' Ремонтувальник площинних спортивних споруд'}
                  </td>
                </tr>
                <tr>
                  <td colSpan={6} className={relatedCourses.spacer} />
                </tr>
                <tr>
                  <td
                    className={`${relatedCourses.course} ${relatedCourses.isFirst}`}
                  >
                    <span className={relatedCourses.code}>8290.2</span> Оператор
                    електронно-обчислювальних та обчислювальних машин
                  </td>
                  <td rowSpan={13} className={relatedCourses.arrow}>
                    &nbsp;&nbsp;&nbsp;&nbsp;
                  </td>
                  <td rowSpan={13} className={relatedCourses.nextCourse}>
                    <span className={relatedCourses.code}>5.05010301</span>
                    {' Розробка програмного забезпечення'}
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
                    <span className={relatedCourses.code}>4113</span> Оператор з
                    обробки інформації та програмного забезпечення
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4114</span> Оператор з
                    уведення даних в ЕОМ (ОМ)
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4112</span> Оператор
                    комп’ютерного набору
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4112</span> Оператор
                    комп’ютерної верстки
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4112</span> Оператор
                    інформаційно-комунікаційних мереж
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4112</span> Оператор
                    копіювальних та розмножувальних машин
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>7241,2</span>
                    {
                      ' Електромеханік з ремонту та обслуговування устаткування інформаційних систем'
                    }
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>7241</span>
                    {
                      ' Електромеханік з ремонту та обслуговування лічильно-обчислювальних машин'
                    }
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
                    <span className={relatedCourses.code}>4141</span> Оброблювач
                    інформаційного матеріалу
                  </td>
                </tr>
                <tr>
                  <td className={relatedCourses.course}>
                    <span className={relatedCourses.code}>4112</span>
                    {' Укладальник тексту'}
                  </td>
                </tr>
                <tr>
                  <td
                    className={`${relatedCourses.course} ${relatedCourses.isLast}`}
                  >
                    <span className={relatedCourses.code}>4112</span>
                    {' Шифрувальник'}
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
    </PageContent>
  )
}
