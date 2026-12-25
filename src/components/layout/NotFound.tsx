import type { FC } from 'react'

import { ActionLink } from '../ActionLink'
import logo from './assets/logo.png?url'
import styles from './NotFound.module.scss'

/** Whole page for missing addresses, without the header and footer of `App` */
export const NotFound: FC = () => (
  <main className={styles.root}>
    <img className={styles.logo} src={logo} alt="ПІБ МНТУ" />
    <h1 className={styles.heading}>
      <span className={styles.code}>404</span>{' '}
      <span className={styles.message}>Сторінку не знайдено</span>
    </h1>
    <ActionLink variant="wide" href="/">
      На головну
    </ActionLink>
  </main>
)
