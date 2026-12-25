import type { FC } from 'react'

import { Schedule } from '../Schedule'
import styles from './TopBar.module.scss'

export const TopBar: FC = () => {
  return (
    <div className={styles.root}>
      <div className={styles.wrapper}>
        <button
          type="button"
          className={styles.schedule}
          title="Розклад занять"
          aria-expanded={false}
          aria-controls="schedule-popup"
          data-schedule-button
        >
          <span className={styles.tab}>Розклад занять</span>
        </button>
        <div id="schedule-popup" className={styles.popup} hidden>
          <div className={styles.arrow} />
          <div className={styles.box}>
            <div>
              <br />
              <p className={styles.hint}>
                Тут Ви можете завжди знайти останній розклад занять для Вашого
                курсу
              </p>
              <br />
            </div>
            <Schedule placement="popup" className={styles.files} />
          </div>
        </div>
      </div>
    </div>
  )
}
