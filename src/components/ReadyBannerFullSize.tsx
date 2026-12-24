import { ApplyButton } from './ApplyButton'
import styles from './ReadyBanner.module.scss'

export default () => {
  return (
    <div className={styles.wrapper}>
      <div className={`${styles.root} ${styles.isFullSize}`}>
        <div className={styles.title}>
          Вже вирішив?
          <br />
          Подай заявку на вступ в режимі онлайн!
        </div>
        <div className={styles.action}>
          <ApplyButton className={styles.button} />
        </div>
      </div>
    </div>
  )
}
