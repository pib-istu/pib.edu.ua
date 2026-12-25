import type { FC } from 'react'

import cityLibraryBanner from './assets/Footer/city-library@2x.webp?url'
import youthLibraryBanner from './assets/Footer/youth-library.gif?url'
import ministryOfEducationBanner from './assets/Footer/ministry-of-education@2x.webp?url'
import onlineAdmissionBanner from './assets/Footer/online-admission@2x.webp?url'
import rabotaUaBanner from './assets/Footer/rabota-ua.png?url'
import mapPinIcon from './assets/Footer/map-pin.svg?url&no-inline'
import privat24Banner from './assets/Footer/privat24@2x.webp?url'
import styles from './Footer.module.scss'

const CURRENT_YEAR = new Date().getFullYear()

export const Footer: FC = () => {
  return (
    <footer className={styles.root}>
      <div className={styles.upper}>
        <div className={styles.upperWrapper}>
          <div className={`${styles.column} ${styles.about}`}>
            <div className={styles.title}>
              <span className={styles.titleText}>Про ПІБ МНТУ</span>
            </div>
            <div className={styles.content}>
              <p className={styles.text}>
                Вищий навчальний заклад IV ступеня акредитації, підпорядкований
                Міністерству освіти і науки, молоді та спорту України.
              </p>
              <p className={styles.text}>
                Місія університету: надання якісної вищої технічної,
                економічної, гуманітарної освіти, щоб гарантувати випускникам
                ефективну участь у громадській і професійній діяльності,
                розбудові незалежної України, підвищенні добробуту українського
                народу; формування загальнолюдських цінностей, збереження
                кращого вітчизняного досвіду вищої школи, традицій європейського
                гуманізму.
              </p>
              <p className={styles.text}>
                <a className={styles.moreLink} href="/pib/about">
                  Детальніше
                </a>
              </p>
            </div>
          </div>
          <div className={`${styles.column} ${styles.partners}`}>
            <div className={styles.title}>
              <span className={styles.titleText}>Партнери</span>
            </div>
            <div className={styles.content}>
              <a
                className={styles.partnerLink}
                href="http://www.cbs.poltava.ua"
                rel="nofollow"
                target="_blank"
                title="Полтавська міська ЦБС"
                aria-label="Полтавська міська ЦБС"
              >
                <img
                  className={styles.partner}
                  src={cityLibraryBanner}
                  width={129}
                  height={54}
                  alt="Полтавська міська ЦБС"
                />
              </a>
              <a
                className={styles.partnerLink}
                href="http://libgonchar.org"
                rel="nofollow"
                target="_blank"
                title="Полтавська обласна бібліотека для юнацтва імені Олеся Гончара"
                aria-label="Полтавська обласна бібліотека для юнацтва імені Олеся Гончара"
              >
                <img
                  className={styles.partner}
                  src={youthLibraryBanner}
                  alt="Полтавська обласна бібліотека для юнацтва імені Олеся Гончара"
                />
              </a>
              <a
                className={styles.partnerLink}
                href="http://www.mon.gov.ua/ua/"
                rel="nofollow"
                target="_blank"
                title="Сайт Міністерства освіти і науки, молоді та спорту України"
                aria-label="Сайт Міністерства освіти і науки, молоді та спорту України"
              >
                <img
                  className={styles.partner}
                  src={ministryOfEducationBanner}
                  width={129}
                  height={54}
                  alt="Міністерство освіти і науки, молоді та спорту України"
                />
              </a>
              <a
                className={styles.partnerLink}
                href="http://iosvita.com.ua"
                rel="nofollow"
                target="_blank"
                title="Сайт системи Електронний вступ"
                aria-label="Сайт системи Електронний вступ"
              >
                <img
                  className={styles.partner}
                  src={onlineAdmissionBanner}
                  width={122}
                  height={54}
                  alt="Система Електронний вступ"
                />
              </a>
              <a
                className={styles.partnerLink}
                href="http://rabota.ua/полтава"
                rel="nofollow"
                target="_blank"
                title="Rabota.ua — робота в Полтаві"
                aria-label="Rabota.ua — робота в Полтаві"
              >
                <img
                  className={styles.partner}
                  src={rabotaUaBanner}
                  alt="Rabota.ua — робота в Полтаві"
                  width={129}
                />
              </a>
            </div>
          </div>
          <div className={`${styles.column} ${styles.contacts}`}>
            <div className={styles.title}>
              <span className={styles.titleText}>Контакти</span>
            </div>
            <div className={styles.content}>
              <p className={styles.phone}>
                <a className={styles.phoneLink} href="tel:+380501557774">
                  050 15-57-774
                </a>
                <br />
                <a className={styles.phoneLink} href="tel:+380532508178">
                  (0532) 50-81-78
                </a>
              </p>
              <p className={styles.contact}>
                36039 м. Полтава, вул. Сінна, 7&nbsp;
                <a
                  className={styles.contactLink}
                  href="https://maps.google.com/maps?q=%D0%9F%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D0%B0+%D1%81%D0%B5%D0%BD%D0%BD%D0%BD%D0%B0%D1%8F+7&hl=en&ie=UTF8&sll=49.588267,34.551417&sspn=0.183173,0.308647&t=m&view=map&cid=16253679154153765982&hq=%D0%9F%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D0%B0+%D1%81%D0%B5%D0%BD%D0%BD%D0%BD%D0%B0%D1%8F+7&z=15&iwloc=A"
                  title="Показати ПІБ МНТУ на мапі"
                  aria-label="Показати ПІБ МНТУ на мапі"
                  target="_blank"
                >
                  <img
                    className={styles.mapPin}
                    src={mapPinIcon}
                    alt="Показати ПІБ МНТУ на мапі"
                  />
                </a>
              </p>
              <p className={styles.contact}>
                <a className={styles.contactLink} href="/contact/#contacts-top">
                  написати нам
                </a>
                &nbsp;|&nbsp;
                <a className={styles.contactLink} href="/contact/#req">
                  реквізити
                </a>
              </p>
            </div>
            <a
              target="_blank"
              href='https://next.privat24.ua/payments/form/{"token":"b1141b64-69ca-413c-8d76-1c5f9593f8d2"}'
              aria-label="Оплатити через Приват24"
            >
              <img
                className={styles.payment}
                src={privat24Banner}
                width={268}
                height={79}
                alt="Оплатити через Приват24"
              />
            </a>
          </div>
          <div className={`${styles.column} ${styles.social}`}>
            <div className={styles.title}>
              <span className={styles.titleText}>Ми в мережі</span>
            </div>
            <div className={styles.content}>
              <a
                className={`${styles.network} ${styles.facebook}`}
                href="https://www.facebook.com/plt.business.mntu"
                target="_blank"
                title="ПІБ МНТУ в Facebook"
              >
                ПІБ МНТУ в Facebook
              </a>
              <a
                className={`${styles.network} ${styles.instagram}`}
                href="https://instagram.com/plt_business_mntu?igshid=1qoeg2592v3se"
                target="_blank"
                title="ПІБ МНТУ в Instagram"
              >
                ПІБ МНТУ в Instagram
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.bottomWrapper}>
          <div className={styles.copyright}>
            <a className={styles.homeLink} href="/">
              Полтавський інститут бізнесу
            </a>
            <span className={styles.university}>
              Міжнародний науково-технічний університет імені академіка Юрія
              Бугая
            </span>
            <br />© 2000-<span data-current-year>{CURRENT_YEAR}</span>
          </div>
          <ul className={styles.menu}>
            <li>
              <a className={styles.menuLink} href="/">
                Головна
              </a>
            </li>
            <li>
              <a className={styles.menuLink} href="/pib/benefits">
                Чому ПІБ МНТУ
              </a>
            </li>
            <li>
              <a className={styles.menuLink} href="/entrant/entrance">
                Вступ
              </a>
            </li>
            <li>
              <a className={styles.menuLink} href="/home/news">
                Останні новини
              </a>
            </li>
            <li>
              <a className={styles.menuLink} href="/entrant/faq">
                Часто запитують
              </a>
            </li>
            <li>
              <a className={styles.menuLink} href="/other/schedule">
                Розклад занять
              </a>
            </li>
            <li>
              <a className={styles.menuLink} href="/contact">
                Контакти
              </a>
            </li>
            <li>
              <a className={styles.menuLink} href="/pib/public-info">
                Публічна інформація
              </a>
            </li>
            <li>
              <a className={styles.menuLink} href="/other/gallery">
                Фотоархів
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
