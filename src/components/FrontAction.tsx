import { ActionLink } from './ActionLink'
import { ApplyButton } from './ApplyButton'
import styles from './FrontAction.module.scss'

export default () => (
  <div id="front_action" className={styles.root}>
    <div className={styles.actionsWrapper}>
      <div className={styles.action}>
        <a className={styles.actionTitle} href="/pib#courses">
          Спеціальності
        </a>{' '}
        <p className={styles.actionText}>
          Пропонуємо <span className="bold">6 спеціальностей</span>, за якими
          здійснюється підготовка фахівців у ПІБ МНТУ
        </p>
        <ActionLink
          variant="split"
          className={styles.actionButton}
          href="/pib#courses"
        >
          Ознайомитись
        </ActionLink>
      </div>
      <div className={`${styles.action} ${styles.juridicalHelp}`}>
        <a className={styles.actionTitle} href="/other/juridical-help">
          Юридична допомога
        </a>{' '}
        <p className={styles.actionText}>
          Потрібна юридична допомога, але ви не маєте змоги звернутися за
          платною допомогою? Скористайтеся послугами безкоштовної юридичної
          студентської клініки!
        </p>
        <ActionLink
          variant="splitOffset"
          className={styles.actionButton}
          href="/other/juridical-help"
        >
          Детальніше
        </ActionLink>
      </div>
      <div className={`${styles.action} ${styles.apply}`}>
        <a className={styles.actionTitle} href="/entrant/apply">
          Бажаєш вчитися?
        </a>
        <br className={styles.actionTitleEnd} />
        <span aria-hidden="true" className={styles.applyIcon} />
        <p className={styles.actionText}>
          Зацікавились ПІБ МНТУ?
          <br />
          Дякуємо за вибір нашого ВУЗу!
          <br />
          Розпочніть свій процес вступу до ПІБ МНТУ прямо зараз, в режимі
          онлайн:
        </p>
        <a className={styles.actionLink} href="/entrant/entrance">
          Вступ до ПІБ МНТУ
        </a>
        <span aria-hidden="true" className={styles.actionArrow}>
          &nbsp;»
        </span>
        <ApplyButton hasBacking className={styles.applyButton} />
      </div>
    </div>
  </div>
)
