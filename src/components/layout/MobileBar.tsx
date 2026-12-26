import type { FC } from 'react'

import logo from './assets/SiteBrand/logo.svg?url&no-inline'
import styles from './MobileBar.module.scss'

export const MobileBar: FC<{ readonly menuId: string }> = ({ menuId }) => (
  <div className={styles.root} data-mobile-bar>
    <a data-mobile-home className={styles.brand} href="/">
      <img className={styles.logo} src={logo} alt="На головну" />
      <span aria-hidden="true">
        Полтавський <span className={styles.nameEnd}>інститут бізнесу</span>
      </span>
    </a>
    <button
      type="button"
      data-menu-button
      className={styles.button}
      aria-label="Відкрити меню"
      aria-controls={menuId}
      aria-expanded={false}
    />
  </div>
)
