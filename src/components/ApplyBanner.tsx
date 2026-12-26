import type { FC } from 'react'

import { ApplyButton } from './ApplyButton'
import styles from './ApplyBanner.module.scss'

interface Props {
  /** For pages without the side menu */
  readonly isFullSize?: boolean
}

export const ApplyBanner: FC<Props> = ({ isFullSize = false }) => (
  <div
    id={isFullSize ? 'ready-apply' : 'ready-apply-other'}
    className={`${styles.root} ${isFullSize ? styles.isFullSize : ''}`}
  >
    <div className={styles.layout}>
      <div className={styles.title}>
        Вже вирішив?
        <br />
        {isFullSize ? (
          <>Подай заявку на вступ в&nbsp;режимі&nbsp;онлайн!</>
        ) : (
          'Подай заявку на вступ!'
        )}
      </div>
      <span className={styles.arrow} />
      <ApplyButton className={styles.button} />
    </div>
  </div>
)
