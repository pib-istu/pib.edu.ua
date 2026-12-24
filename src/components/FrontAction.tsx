import { ActionLink } from './ActionLink'
import styles from './FrontAction.module.scss'

export default () => (
  <div id="front_action" className={styles.root}>
    <div id="front_action_wrapper" className={styles.columns}>
      <div className="slot1">
        <a className="title" href="/pib#courses">
          Спеціальності
        </a>{' '}
        <p>
          Пропонуємо <span className="bold">6 спеціальностей</span>, за якими
          здійснюється підготовка фахівців у ПІБ МНТУ
        </p>
        <ActionLink variant="split" className="button" href="/pib#courses">
          Ознайомитись
        </ActionLink>
      </div>
      <div className="slot2">
        <a className="title" href="/other/juridical-help">
          Юридична допомога
        </a>{' '}
        <p>
          Потрібна юридична допомога, але ви не маєте змоги звернутися за
          платною допомогою? Скористайтеся послугами безкоштовної юридичної
          студентської клініки!
        </p>
        <ActionLink
          variant="splitOffset"
          className="button"
          href="/other/juridical-help"
        >
          Детальніше
        </ActionLink>
      </div>
      <div className="slot3">
        <a className="title" href="/entrant/apply">
          Бажаєш вчитися?
        </a>
        <br className="clear-both" />
        <span aria-hidden="true" className={styles.spacer} />
        <p>
          Зацікавились ПІБ МНТУ?
          <br />
          Дякуємо за вибір нашого ВУЗу!
          <br />
          Розпочніть свій процес вступу до ПІБ МНТУ прямо зараз, в режимі
          онлайн:
        </p>
        <a className="link" href="/entrant/entrance">
          Вступ до ПІБ МНТУ
        </a>
        <span aria-hidden="true" className="arrow">
          &nbsp;»
        </span>
        <ActionLink
          variant="wideBacked"
          className="button"
          href="/entrant/apply"
        >
          Подати заявку на вступ
        </ActionLink>
      </div>
    </div>
  </div>
)
