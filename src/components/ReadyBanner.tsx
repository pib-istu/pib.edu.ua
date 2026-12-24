import { ApplyButton } from './ApplyButton'
import styles from './ReadyBanner.module.scss'

export default () => {
  return (
    <div>
      <div className={styles.root}>
        <div className={styles.title}>
          Вже вирішив?
          <br />
          Подай заявку на вступ!
        </div>
        <div className={styles.action}>
          <ApplyButton className={styles.button} />
        </div>
      </div>
    </div>
  )
}
