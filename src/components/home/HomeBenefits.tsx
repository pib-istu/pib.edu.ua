import type { FC } from 'react'

import styles from './HomeBenefits.module.scss'

export const HomeBenefits: FC = () => (
  <ul className={styles.root}>
    <li className={styles.promoItem}>
      <a
        className={`${styles.promoLink} ${styles.quality}`}
        href="/pib/benefits/#anchor1"
      >
        <span className={styles.promoTitle}>
          Якість та
          <br />
          досвід
        </span>
        <br />
        <span className={styles.promoText}>
          Успішно надаємо якісну освіту вже понад 20-ть років
        </span>
      </a>
    </li>
    <li className={styles.promoItem}>
      <a
        className={`${styles.promoLink} ${styles.diploma}`}
        href="/pib/benefits/#anchor2"
      >
        <span className={styles.promoTitle}>
          Диплом
          <br />
          міжнародного зразка
        </span>
        <br />
        <span className={styles.promoText}>
          Відкрийте для себе шлях закордон з дипломом МНТУ
        </span>
      </a>
    </li>
    <li className={styles.promoItem}>
      <a
        className={`${styles.promoLink} ${styles.professionalism}`}
        href="/pib/benefits/#anchor3"
      >
        <span className={styles.promoTitle}>Професіоналізм</span>
        <br />
        <span className={styles.promoText}>
          Ми знаємо як зробити так, щоб наші випускники стали найкращими
        </span>
      </a>
    </li>
  </ul>
)
