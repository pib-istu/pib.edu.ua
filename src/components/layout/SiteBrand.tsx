import type { FC } from 'react'

import logo from './assets/SiteBrand/logo.svg?url&no-inline'
import styles from './SiteBrand.module.scss'

export const SiteBrand: FC = () => {
  return (
    <div className={styles.root}>
      <div className={styles.logo}>
        <a className={styles.link} href="/" aria-label="На головну">
          <img className={styles.image} src={logo} alt="ПІБ МНТУ" />
        </a>
        <div className={styles.name}>
          <span className={styles.title}>
            <a className={styles.link} href="/" title="На головну">
              Полтавський інститут бізнесу
            </a>
          </span>
          <span className={styles.subtitle}>
            <a className={styles.link} href="/" title="На головну">
              Міжнародний науково-технічний університет імені академіка Юрія
              Бугая
            </a>
          </span>
        </div>
      </div>
      <a className={styles.phone} href="tel:+380501557774">
        050 15-57-774
      </a>
    </div>
  )
}
