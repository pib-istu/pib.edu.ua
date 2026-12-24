import { OverlayLink } from './OverlayLink'
import styles from './ReadyBanner2.module.scss'

export default () => {
  return (
    <div>
      <ul className={styles.root}>
        <OverlayLink
          href="/pib/benefits"
          title="Чому ПІБ МНТУ"
          description="Про наші ключові переваги"
          className={styles.item}
          linkClassName={`${styles.link} ${styles.benefits}`}
        />
        <OverlayLink
          href="/entrant/entrance"
          title="Вступ до ПІБ МНТУ"
          description="Про процес та умови вступу"
          className={styles.item}
          linkClassName={`${styles.link} ${styles.entrance}`}
        />
      </ul>
    </div>
  )
}
