import { OverlayLink } from '../OverlayLink'
import styles from './ReadyBanner2.module.scss'

export default () => {
  return (
    <ul id="pib-course-actions" className={styles.root}>
      <OverlayLink
        href="/pib/benefits"
        title="Чому ПІБ МНТУ"
        description="Про наші ключові переваги"
        className={styles.item}
        icon="reasons"
        size="small"
      />
      <OverlayLink
        href="/entrant/entrance"
        title="Вступ до ПІБ МНТУ"
        description="Про процес та умови вступу"
        className={styles.item}
        icon="student"
        size="small"
      />
    </ul>
  )
}
