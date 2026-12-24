import type { FC } from 'react'

import styles from './HomeBenefits.module.scss'

export const HomeBenefits: FC = () => (
  <ul className={styles.root}>
    <li className={styles.item}>
      <a
        className={`${styles.link} ${styles.quality}`}
        href="/pib/benefits/#anchor1"
      >
        <span className={styles.title}>
          Якість та
          <br />
          досвід
        </span>
        <br />
        <span className={styles.text}>
          Успішно надаємо якісну освіту вже понад 20-ть років
        </span>
      </a>
    </li>
    <li className={styles.item}>
      <a
        className={`${styles.link} ${styles.diploma}`}
        href="/pib/benefits/#anchor2"
      >
        <span className={styles.title}>
          Диплом
          <br />
          міжнародного зразка
        </span>
        <br />
        <span className={styles.text}>
          Відкрийте для себе шлях за кордон з дипломом МНТУ
        </span>
      </a>
    </li>
    <li className={styles.item}>
      <a
        className={`${styles.link} ${styles.professionalism}`}
        href="/pib/benefits/#anchor3"
      >
        <span className={styles.title}>Професіоналізм</span>
        <br />
        <span className={styles.text}>
          Ми знаємо як зробити так, щоб наші випускники стали найкращими
        </span>
      </a>
    </li>
  </ul>
)
