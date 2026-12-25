import type { FC } from 'react'

import logo from './assets/SiteBrand/logo.png?url'
import styles from './SiteBrand.module.scss'

export const SiteBrand: FC = () => {
  return (
    <>
      <div className={styles.logo}>
        <a className={styles.link} href="/" title="На головну">
          <img className={styles.image} src={logo} alt="ПІБ МНТУ" />
        </a>{' '}
        <br />
        <span className={styles.title}>
          <a className={styles.link} href="/" title="На головну">
            Полтавський інститут Бізнесу
          </a>
        </span>
        <span className={styles.subtitle}>
          <a className={styles.link} href="/" title="На головну">
            Міжнародний науково-технічний університет імені академіка Юрія Бугая
          </a>
        </span>
      </div>
      <div className={styles.contact}>
        {/* <a className="header_contact_mail" href="mailto:info@pib.edu.ua" rel="#header_mail_box" title="Написати нам">Написати нам</a> */}
        <span className={styles.phone}>050 15-57-774</span>
      </div>
    </>
  )
}
