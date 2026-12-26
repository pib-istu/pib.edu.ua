import { PageHeading } from 'components/PageHeading'
import { PageContent } from 'components/layout/PageContent'
import rectorPhoto from './assets/contact/rector.jpg?url'
import styles from './contact.module.scss'

export const title = 'ПІБ МНТУ - Полтавський інститут бізнесу - Контакти'

const INSTITUTE_STUDENTS = '(для студентів інституту)'
const COLLEGE_STUDENTS = '(для студентів коледжу)'

const renderBankDetails = (
  students: string,
  iban: string,
  bankCode: string,
) => (
  <table className={`${styles.table} ${styles.bankDetails}`}>
    <tbody>
      <tr className={`${styles.row} ${styles.account}`}>
        <td className={styles.label}>
          Р/р:<span className={styles.students}> {students}</span>
        </td>
        <td className={styles.value}>{iban}</td>
      </tr>
      <tr className={styles.row}>
        <td className={styles.label}>МФО:</td>
        <td className={styles.value}>{bankCode}</td>
      </tr>
    </tbody>
  </table>
)

export default () => {
  return (
    <PageContent hasSidebar={false}>
      <PageHeading>Контакти </PageHeading>
      <div className={styles.root}>
        <div className={styles.top}>
          <div id="contacts-top">
            <div className={`${styles.mainTitle} ${styles.address}`}>
              Адреса:
            </div>
            <div className={styles.addressText}>
              <a
                href="https://maps.google.com/maps?f=q&source=embed&hl=en&geocode=&q=%D0%9F%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D0%B0+%D1%81%D0%B5%D0%BD%D0%BD%D0%BD%D0%B0%D1%8F+7&aq=&sll=49.588267,34.551417&sspn=0.183173,0.308647&t=m&ie=UTF8&view=map&cid=16253679154153765982&hq=%D0%9F%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D0%B0+%D1%81%D0%B5%D0%BD%D0%BD%D0%BD%D0%B0%D1%8F+7&hnear=&ll=49.588236,34.539428&spn=0.009487,0.017939&z=15&iwloc=A"
                target="_blank"
                title="показати на мапі"
                className={styles.addressLink}
              >
                36039, м. Полтава, вул. Сінна, 7
              </a>
            </div>
            <div className={`${styles.mainTitle} ${styles.phone}`}>
              Телефон:
            </div>
            <div className={styles.phones}>
              <div>
                <a className={styles.phoneLink} href="tel:+380501557774">
                  <span className={styles.cityCode}>+38 050</span> 15-57-774
                </a>
                <br />
                <a className={styles.phoneLink} href="tel:+380532508178">
                  <span className={styles.cityCode}>+38 (0532)</span> 50-81-78
                </a>
                <br />
                <a className={styles.phoneLink} href="tel:+380532508105">
                  <span className={styles.cityCode}>+38 (0532)</span> 50-81-05
                </a>
              </div>
            </div>
            <div className={`${styles.mainTitle} ${styles.fax}`}>Факс:</div>
            <div className={styles.faxNumber}>
              <span className={styles.cityCode}>(0532)</span> 50-81-79
            </div>
            <div className={styles.email}>
              <span className={styles.emailBox}>
                <a href="mailto:info@pib.edu.ua" className={styles.emailLink}>
                  info@pib.edu.ua
                </a>
              </span>
            </div>
          </div>
          <div>
            <div className={styles.map}>
              <iframe
                title="ПІБ МНТУ на мапі"
                className={styles.mapFrame}
                loading="lazy"
                src="https://maps.google.com/maps?f=q&source=s_q&hl=en&geocode=&q=%D0%9F%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D0%B0+%D1%81%D0%B5%D0%BD%D0%BD%D0%BD%D0%B0%D1%8F+7&aq=&sll=49.588267,34.551417&sspn=0.183173,0.308647&t=m&ie=UTF8&view=map&cid=16253679154153765982&hq=%D0%9F%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D0%B0+%D1%81%D0%B5%D0%BD%D0%BD%D0%BD%D0%B0%D1%8F+7&hnear=&ll=49.588236,34.539428&spn=0.009487,0.017939&z=15&iwloc=A&output=embed"
              />
              <span className={styles.mapLink}>
                <a
                  href="https://maps.google.com/maps?f=q&source=embed&hl=en&geocode=&q=%D0%9F%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D0%B0+%D1%81%D0%B5%D0%BD%D0%BD%D0%BD%D0%B0%D1%8F+7&aq=&sll=49.588267,34.551417&sspn=0.183173,0.308647&t=m&ie=UTF8&view=map&cid=16253679154153765982&hq=%D0%9F%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D0%B0+%D1%81%D0%B5%D0%BD%D0%BD%D0%BD%D0%B0%D1%8F+7&hnear=&ll=49.588236,34.539428&spn=0.009487,0.017939&z=15&iwloc=A"
                  className="external gold italic"
                >
                  показати на мапі
                </a>
              </span>
            </div>
          </div>
        </div>
        <ul id="contacts-other" className={styles.other}>
          <li className={styles.departments}>
            <h2 className={styles.title}>Відділи ПІБ МНТУ</h2>
            <table className={styles.table}>
              <tbody>
                <tr className={styles.row}>
                  <td className={styles.label}>Приймальня ректора:</td>
                  <td className={`${styles.value} center`}>
                    <a className={styles.phoneLink} href="tel:+380532508178">
                      50-81-78
                    </a>
                    {', '}
                    <a className={styles.phoneLink} href="tel:+380532508179">
                      50-81-79
                    </a>
                  </td>
                </tr>
                <tr className={styles.row}>
                  <td className={styles.label}>Бухгалтерія:</td>
                  <td className={`${styles.value} center`}>
                    <a className={styles.phoneLink} href="tel:+380532508104">
                      50-81-04
                    </a>
                  </td>
                </tr>
                <tr className={styles.row}>
                  <td className={styles.label}>Відділ кадрів:</td>
                  <td className={`${styles.value} center`}>
                    <a className={styles.phoneLink} href="tel:+380532508103">
                      50-81-03
                    </a>
                  </td>
                </tr>
                <tr className={styles.row}>
                  <td className={styles.label}>Навчальний відділ:</td>
                  <td className={`${styles.value} center`}>
                    <a className={styles.phoneLink} href="tel:+380532610892">
                      61-08-92
                    </a>
                  </td>
                </tr>
                <tr className={styles.row}>
                  <td className={styles.label}>Бібліотека:</td>
                  <td className={`${styles.value} center`}>
                    <a className={styles.phoneLink} href="tel:+380532506783">
                      50-67-83
                    </a>
                  </td>
                </tr>
                <tr className={styles.row}>
                  <td className={styles.label}>Приймальна комісія:</td>
                  <td className={`${styles.value} center`}>
                    <a className={styles.phoneLink} href="tel:+380532508105">
                      50-81-05
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </li>
          <li className={styles.hours}>
            <h2 className={styles.title}>Години праці</h2>
            <table className={styles.table}>
              <tbody>
                <tr className={styles.row}>
                  <td className={styles.label}>
                    Понеділок‑
                    <wbr />
                    Четвер:
                  </td>
                  <td className={`${styles.value} center bold`}>
                    8:30 <span className={styles.dim}>–</span> 17:30
                  </td>
                </tr>
                <tr className={styles.row}>
                  <td className={styles.label}>П’ятниця:</td>
                  <td className={`${styles.value} center bold`}>
                    8:30 <span className={styles.dim}>–</span> 16:30
                  </td>
                </tr>
                <tr className={styles.row}>
                  <td className={styles.label}>Субота, Неділя:</td>
                  <td className={`${styles.value} center bold`}>
                    <span className={styles.dim}>Вихідний</span>
                  </td>
                </tr>
              </tbody>
            </table>
            <p className={styles.lunchBreak}>
              <span className={`${styles.dim} bold`}>Обідня перерва:</span>
              {' 12:00'} <span className={styles.dim}>–</span> 13:00
            </p>
          </li>
          <li className={styles.requisites}>
            <h2 id="req" className={styles.title}>
              Реквізити
            </h2>
            <table className={styles.table}>
              <tbody>
                <tr className={styles.row}>
                  <td className={styles.label}>Назва організації:</td>
                  <td className={styles.value}>ПІБ МНТУ</td>
                </tr>
                <tr className={styles.row}>
                  <td className={styles.label}>Юридична адреса:</td>
                  <td className={styles.value}>
                    36039, м. Полтава, вул. Сінна, 7
                  </td>
                </tr>
                <tr className={styles.row}>
                  <td className={styles.label}>Телефон:</td>
                  <td className={styles.value}>
                    <a className={styles.phoneLink} href="tel:+380532508104">
                      (0532) 50-81-04
                    </a>
                  </td>
                </tr>
                <tr className={styles.row}>
                  <td className={styles.label}>Код ЄДРПОУ:</td>
                  <td className={styles.value}>25733656</td>
                </tr>
              </tbody>
            </table>
            <p className={styles.requisitesNote}>
              Дізнатися інші реквізити можливо в{' '}
              <span className="bold">бухгалтерії</span> за телефоном{' '}
              <a
                className={`bold ${styles.phoneLink}`}
                href="tel:+380532508104"
              >
                50-81-04
              </a>
            </p>
          </li>
          <li className={styles.payment}>
            <h2 className={styles.title}>Ректор ПІБ МНТУ</h2>
            <p>
              Лавриненко Сергій Іванович
              <br />
              <a className={styles.phoneLink} href="tel:+380532508178">
                Контактний телефон: 50-81-78
              </a>
            </p>
            <img
              src={rectorPhoto}
              alt="Лавриненко Сергій Іванович"
              className={styles.rectorPhoto}
            />
          </li>
          <li className={styles.payment}>
            <h2 className={styles.title}>
              {`Прийом платежів ${INSTITUTE_STUDENTS}`}
            </h2>
            <p>
              Ви можете здійснити платіж за навчання в будь-якому філіалі банку{' '}
              <a
                href="https://online.ukrsibbank.com/ibank/"
                className="gold external"
                target="_blank"
              >
                «Укрсиббанк»
              </a>{' '}
              або{' '}
              <a
                href="http://old.privatbank.ua/info/index1.stm?fileName=d6_6_1_1ar.html"
                className="gold external"
                target="_blank"
              >
                «ПриватБанк»
              </a>{' '}
              за наступними реквізитами:
            </p>
            <table className={styles.table}>
              <tbody>
                <tr className={styles.row}>
                  <td className={styles.label}>Назва організації:</td>
                  <td className={styles.value}>ПІБ МНТУ</td>
                </tr>
                <tr className={styles.row}>
                  <td className={styles.label}>Юридична адреса:</td>
                  <td className={styles.value}>
                    36039, м. Полтава, вул. Сінна, 7
                  </td>
                </tr>
                <tr className={styles.row}>
                  <td className={styles.label}>Код ЄДРПОУ:</td>
                  <td className={styles.value}>25733656</td>
                </tr>
                <tr className={styles.row}>
                  <td className={styles.label}>ПІБ:</td>
                  <td className={styles.value}>
                    ПІБ студента (повністю), група
                  </td>
                </tr>
                <tr className={styles.row}>
                  <td className={styles.label}>Призначення платежу:</td>
                  <td className={styles.value}>за навчання</td>
                </tr>
              </tbody>
            </table>
            <p className={styles.bank}>
              Для банку{' '}
              <a
                href="https://online.ukrsibbank.com/ibank/"
                className="gold external"
                target="_blank"
              >
                «Укрсиббанк»
              </a>
              :
            </p>
            {renderBankDetails(
              INSTITUTE_STUDENTS,
              'UA913510050000026000236957700',
              '351005',
            )}
            <p className={styles.bank}>
              Для банку{' '}
              <a
                href="http://old.privatbank.ua/info/index1.stm?fileName=d6_6_1_1ar.html"
                className="gold external"
                target="_blank"
              >
                «ПриватБанк»
              </a>
              :
            </p>
            {renderBankDetails(
              INSTITUTE_STUDENTS,
              'UA163314010000026006173764001',
              '331401',
            )}
          </li>
          <li className={styles.payment}>
            <h2
              className={styles.title}
            >{`Прийом платежів ${COLLEGE_STUDENTS}`}</h2>
            <p>
              Ви можете здійснити платіж за навчання в будь-якому філіалі банку{' '}
              <a
                href="https://online.ukrsibbank.com/ibank/"
                className="gold external"
                target="_blank"
              >
                «Укрсиббанк»
              </a>{' '}
              або{' '}
              <a
                href="http://old.privatbank.ua/info/index1.stm?fileName=d6_6_1_1ar.html"
                className="gold external"
                target="_blank"
              >
                «ПриватБанк»
              </a>{' '}
              за наступними реквізитами:
            </p>
            <table className={styles.table}>
              <tbody>
                <tr className={styles.row}>
                  <td className={styles.label}>Назва організації:</td>
                  <td className={styles.value}>ПІБ МНТУ</td>
                </tr>
                <tr className={styles.row}>
                  <td className={styles.label}>Юридична адреса:</td>
                  <td className={styles.value}>
                    36039, м. Полтава, вул. Сінна, 7
                  </td>
                </tr>
                <tr className={styles.row}>
                  <td className={styles.label}>Код ЄДРПОУ:</td>
                  <td className={styles.value}>25733656</td>
                </tr>
                <tr className={styles.row}>
                  <td className={styles.label}>ПІБ:</td>
                  <td className={styles.value}>
                    ПІБ студента (повністю), група
                  </td>
                </tr>
                <tr className={styles.row}>
                  <td className={styles.label}>Призначення платежу:</td>
                  <td className={styles.value}>за навчання</td>
                </tr>
              </tbody>
            </table>
            <p className={styles.bank}>
              Для банку{' '}
              <a
                href="https://online.ukrsibbank.com/ibank/"
                className="gold external"
                target="_blank"
              >
                «Укрсиббанк»
              </a>
              :
            </p>
            {renderBankDetails(
              COLLEGE_STUDENTS,
              'UA383510050000026002591683900',
              '351005',
            )}
            <p className={styles.bank}>
              Для банку{' '}
              <a
                href="http://old.privatbank.ua/info/index1.stm?fileName=d6_6_1_1ar.html"
                className="gold external"
                target="_blank"
              >
                «ПриватБанк»
              </a>
              :
            </p>
            {renderBankDetails(
              COLLEGE_STUDENTS,
              'UA133314010000026004054611554',
              '331401',
            )}
          </li>
        </ul>
      </div>
    </PageContent>
  )
}
