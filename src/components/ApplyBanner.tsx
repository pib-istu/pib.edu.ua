import type { FC } from 'react'

import { ApplyButton } from './ApplyButton'
import styles from './ApplyBanner.module.scss'

interface Props {
  /** For pages without the side menu */
  readonly isFullSize?: boolean
}

const ApplyBanner: FC<Props> = ({ isFullSize = false }) => (
  <div
    id={isFullSize ? 'ready-apply' : 'ready-apply-other'}
    className={`${styles.root} ${isFullSize ? styles.isFullSize : ''}`}
  >
    <div className={styles.title}>
      Вже вирішив?
      <br />
      {isFullSize
        ? 'Подай заявку на вступ в режимі онлайн!'
        : 'Подай заявку на вступ!'}
    </div>
    <div className={styles.action}>
      <ApplyButton className={styles.button} />
    </div>
  </div>
)

export default ApplyBanner
