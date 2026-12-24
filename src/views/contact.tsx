import { PageHeader } from 'components/PageHeader'
import { WithSidebar } from 'components/WithSidebar'
import rectorPhoto from './assets/contact/rector.jpg?url'
import styles from './contact.module.scss'

export const title = 'ПІБ МНТУ - Полтавський інститут Бізнесу - Контакти'

export default () => {
  return (
    <WithSidebar shouldShowSidebar={false}>
      <PageHeader>Контакти </PageHeader>
      <div className={styles.content}>
        <div id="contacts-top" className={styles.main}>
          <div className={`${styles.mainTitle} ${styles.address}`}>Адреса:</div>
          <div className={styles.addressText}>
            <a
              href="https://maps.google.com/maps?f=q&source=embed&hl=en&geocode=&q=%D0%9F%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D0%B0+%D1%81%D0%B5%D0%BD%D0%BD%D0%BD%D0%B0%D1%8F+7&aq=&sll=49.588267,34.551417&sspn=0.183173,0.308647&t=m&ie=UTF8&view=map&cid=16253679154153765982&hq=%D0%9F%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D0%B0+%D1%81%D0%B5%D0%BD%D0%BD%D0%BD%D0%B0%D1%8F+7&hnear=&ll=49.588236,34.539428&spn=0.009487,0.017939&z=15&iwloc=A"
              target="_blank"
              title="показати на мапі"
              className={styles.addressLink}
            >
              36039, м. Полтава, вул. Сінна,7
            </a>
          </div>
          <div className={`${styles.mainTitle} ${styles.phone}`}>Телефон:</div>
          <div className={styles.phones}>
            <div>
              <span className={styles.cityCode}>+38 050</span> 15-57-774
              <br />
              <span className={styles.cityCode}>+38 (0532)</span> 50-81-78
              <br />
              <span className={styles.cityCode}>+38 (0532)</span> 50-81-05
            </div>
          </div>
          <div className={`${styles.mainTitle} ${styles.fax}`}>Факс:</div>
          <div className={styles.faxNumber}>
            <span className={styles.cityCode}>(0532)</span> 50-81-79
          </div>
          <style>{'.drop-element { display: none; }'}</style>
          <div className={styles.email}>
            <span className={styles.emailBox}>
              <a href="mailto:info@pib.edu.ua" className={styles.emailLink}>
                info@pib.edu.ua
              </a>
            </span>
          </div>
        </div>
        <div className={styles.mapWrapper}>
          <div className={styles.map}>
            <iframe
              title="ПІБ МНТУ на мапі"
              width={419}
              height={341}
              frameBorder={0}
              scrolling="no"
              marginHeight={0}
              marginWidth={0}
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
        <div className={styles.clear} />
        <ul id="contacts-other" className={styles.other}>
          <li className={`${styles.item} ${styles.departments}`}>
            <h2 className={styles.title}>Відділи ПІБ МНТУ</h2>
            <table
              width={388}
              className={styles.table}
              cellSpacing={0}
              cellPadding={0}
            >
              <tbody>
                <tr className={styles.row}>
                  <td className={styles.label}>Приймальня ректора:</td>
                  <td className={`${styles.value} center`}>
                    50-81-78, 50-81-79
                  </td>
                </tr>
                <tr className={styles.row}>
                  <td className={styles.label}>Бухгалтерія:</td>
                  <td className={`${styles.value} center`}>50-81-04</td>
                </tr>
                <tr className={styles.row}>
                  <td className={styles.label}>Відділ кадрів:</td>
                  <td className={`${styles.value} center`}>50-81-03</td>
                </tr>
                <tr className={styles.row}>
                  <td className={styles.label}>Навчальний відділ:</td>
                  <td className={`${styles.value} center`}>61-08-92</td>
                </tr>
                <tr className={styles.row}>
                  <td className={styles.label}>Бібліотека:</td>
                  <td className={`${styles.value} center`}>50-67-83</td>
                </tr>
                <tr className={styles.row}>
                  <td className={styles.label}>Приймальна комісія:</td>
                  <td className={`${styles.value} center`}>50-81-05</td>
                </tr>
              </tbody>
            </table>
          </li>
          <li className={`${styles.item} ${styles.hours}`}>
            <h2 className={styles.title}>Години праці</h2>
            <table
              width={320}
              className={styles.table}
              cellSpacing={0}
              cellPadding={0}
            >
              <tbody>
                <tr className={styles.row}>
                  <td className={styles.label}>Понеділок‑Четверг:</td>
                  <td className={`${styles.value} center bold`}>
                    8:30 <span className={styles.dim}>–</span> 17:30
                  </td>
                </tr>
                <tr className={styles.row}>
                  <td className={styles.label}>П`ятниця:</td>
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
          <li className={`${styles.item} ${styles.requisites}`}>
            <h2 id="req" className={styles.title}>
              Реквізити
            </h2>
            <table
              width={388}
              className={styles.table}
              cellSpacing={0}
              cellPadding={0}
            >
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
                  <td className={styles.value}>(0532) 50-81-04 </td>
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
              <span className="bold">50-81-04</span>
            </p>
          </li>
          <li className={`${styles.item} ${styles.payment}`}>
            <h2 className={styles.title}>Ректор ПІБ МНТУ</h2>
            <p>
              Лавриненко Сергій Іванович
              <br />
              Контактний телефон: 50-81-78
            </p>
            <img
              src={rectorPhoto}
              alt="Лавриненко Сергій Іванович"
              style={{ maxWidth: '100%' }}
            />
          </li>
          <li
            className={`${styles.item} ${styles.payment}`}
            style={{ paddingRight: '40px' }}
          >
            <h2 className={styles.title}>
              Прийом платежів (для студентів інституту)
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
            <table
              width={430}
              className={styles.table}
              cellSpacing={0}
              cellPadding={0}
            >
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
                  <td className={styles.label}>П.І.Б:</td>
                  <td className={styles.value}>
                    П.І.Б студента (повністю), група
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
            <table
              width={430}
              className={styles.table}
              cellSpacing={0}
              cellPadding={0}
            >
              <tbody>
                <tr className={styles.row}>
                  <td className={styles.label}>Р\р:</td>
                  <td className={styles.value}>
                    UA913510050000026000236957700
                  </td>
                </tr>
                <tr className={styles.row}>
                  <td className={styles.label}>МФО:</td>
                  <td className={styles.value}>351005</td>
                </tr>
              </tbody>
            </table>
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
            <table
              width={430}
              className={styles.table}
              cellSpacing={0}
              cellPadding={0}
            >
              <tbody>
                <tr className={styles.row}>
                  <td className={styles.label}>Р\р:</td>
                  <td className={styles.value}>
                    UA163314010000026006173764001
                  </td>
                </tr>
                <tr className={styles.row}>
                  <td className={styles.label}>МФО:</td>
                  <td className={styles.value}>331401</td>
                </tr>
              </tbody>
            </table>
          </li>
          <li className={`${styles.item} ${styles.payment}`}>
            <h2 className={styles.title}>
              Прийом платежів (для студентів колледжу)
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
            <table
              width={430}
              className={styles.table}
              cellSpacing={0}
              cellPadding={0}
            >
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
                  <td className={styles.label}>П.І.Б:</td>
                  <td className={styles.value}>
                    П.І.Б студента (повністю), група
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
            <table
              width={430}
              className={styles.table}
              cellSpacing={0}
              cellPadding={0}
            >
              <tbody>
                <tr className={styles.row}>
                  <td className={styles.label}>Р\р:</td>
                  <td className={styles.value}>
                    UA383510050000026002591683900
                  </td>
                </tr>
                <tr className={styles.row}>
                  <td className={styles.label}>МФО:</td>
                  <td className={styles.value}>351005</td>
                </tr>
              </tbody>
            </table>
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
            <table
              width={430}
              className={styles.table}
              cellSpacing={0}
              cellPadding={0}
            >
              <tbody>
                <tr className={styles.row}>
                  <td className={styles.label}>Р\р:</td>
                  <td className={styles.value}>
                    UA133314010000026004054611554
                  </td>
                </tr>
                <tr className={styles.row}>
                  <td className={styles.label}>МФО:</td>
                  <td className={styles.value}>331401</td>
                </tr>
              </tbody>
            </table>
          </li>
        </ul>
      </div>
    </WithSidebar>
  )
}
