import type { FC } from 'react'

import { ActionLink } from '../ActionLink'
import { ApplyButton } from '../ApplyButton'
import styles from './HomeActions.module.scss'

export const HomeActions: FC = () => (
  <div className={styles.root}>
    <div className={styles.wrapper}>
      <div className={styles.action}>
        <div className={styles.actionContent}>
          <a className={styles.actionTitle} href="/pib#courses">
            Спеціальності
          </a>
          <p className={styles.actionText}>
            Пропонуємо <span className="bold">6 спеціальностей</span>, за якими
            здійснюється підготовка фахівців у ПІБ МНТУ
          </p>
        </div>
        <ActionLink
          variant="split"
          className={styles.actionButton}
          href="/pib#courses"
        >
          Ознайомитись
        </ActionLink>
      </div>
      <div className={`${styles.action} ${styles.juridicalHelp}`}>
        <div className={styles.actionContent}>
          <a className={styles.actionTitle} href="/other/juridical-help">
            Юридична допомога
          </a>
          <p className={styles.actionText}>
            Потрібна юридична допомога, але ви не маєте змоги звернутися за
            платною допомогою? Скористайтеся послугами безкоштовної юридичної
            студентської клініки!
          </p>
        </div>
        <ActionLink
          variant="split"
          className={styles.actionButton}
          href="/other/juridical-help"
        >
          Детальніше
        </ActionLink>
      </div>
      <div className={`${styles.action} ${styles.apply}`}>
        <div className={styles.actionContent}>
          <a className={styles.actionTitle} href="/entrant/apply">
            Бажаєш вчитися?
          </a>
          <p className={styles.actionText}>
            Зацікавились ПІБ МНТУ?
            <br />
            Дякуємо за вибір нашого ЗВО!
            <br />
            Розпочніть свій процес вступу до ПІБ МНТУ прямо зараз, в режимі
            онлайн:
          </p>
          <div className={styles.actionMore}>
            <a className={styles.actionLink} href="/entrant/entrance">
              Вступ до ПІБ МНТУ
            </a>
            <span aria-hidden="true" className={styles.actionArrow}>
              &nbsp;»
            </span>
          </div>
        </div>
        <div className={styles.applyButton}>
          <ApplyButton />
        </div>
      </div>
    </div>
  </div>
)
