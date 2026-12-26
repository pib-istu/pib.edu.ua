import type { FC } from 'react'

import { Files } from './Files'
import styles from './Schedule.module.scss'

interface Props {
  readonly className?: string
  readonly placement?: 'page' | 'popup'
}

export const Schedule: FC<Props> = ({ className, placement = 'page' }) => (
  <div
    className={className}
    data-schedule={placement}
    role="status"
    tabIndex={-1}
  >
    <p className={styles.message} data-schedule-state="loading" hidden>
      Завантажуємо розклад…
    </p>
    <Files data-schedule-state="files" hidden files={[]} />
    <p className={styles.message} data-schedule-state="empty" hidden>
      Розкладу поки немає.
    </p>
    <div data-schedule-state="failed" hidden>
      <p>Не вдалося завантажити розклад.</p>
      <button type="button" className={styles.retry} data-schedule-retry>
        Спробувати ще раз
      </button>
    </div>
  </div>
)
