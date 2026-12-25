import type { FC } from 'react'

import logo from './assets/SiteBrand/logo.png?url'
import styles from './SiteBrand.module.scss'

export const SiteBrand: FC = () => {
  return (
    <>
      <div className={styles.logo}>
        <a className={styles.link} href="/">
          <img
            className={styles.image}
            src={logo}
            alt="ПІБ МНТУ — на головну"
          />
        </a>{' '}
        <br />
        <span className={styles.title}>
          <a className={styles.link} href="/" title="На головну">
            Полтавський інститут бізнесу
          </a>
        </span>
        <span className={styles.subtitle}>
          <a className={styles.link} href="/" title="На головну">
            Міжнародний науково-технічний університет імені академіка Юрія Бугая
          </a>
        </span>
      </div>
      <div className={styles.contact}>
        <span className={styles.phone}>050 15-57-774</span>
      </div>
    </>
  )
}
