import clsx from 'clsx'

import styles from './FrontPromo.module.scss'

export default () => (
  <ul className="front_promo">
    <li>
      <a
        className={clsx('slot_1', styles.root, styles.first)}
        href="/pib/benefits/#anchor1"
      >
        <span className="front_promo_title_double">
          Якість та
          <br />
          досвід
        </span>
        <br />
        <span className="front_promo_sub">
          Успішно надаємо якісну освіту вже понад 20-ть років
        </span>
      </a>
    </li>
    <li>
      <a className={clsx('slot_2', styles.root)} href="/pib/benefits/#anchor2">
        <span className="front_promo_title_double">
          Диплом
          <br />
          міжнародного зразка
        </span>
        <br />
        <span className="front_promo_sub">
          Відкрийте для себе шлях закордон з дипломом МНТУ
        </span>
      </a>
    </li>
    <li>
      <a
        className={clsx('slot_3', styles.root, styles.last)}
        href="/pib/benefits/#anchor3"
      >
        <span className="front_promo_title_double">Професіоналізм</span>
        <br />
        <span className="front_promo_sub">
          Ми знаємо як зробити так, щоб наші випускники стали найкращими
        </span>
      </a>
    </li>
  </ul>
)
