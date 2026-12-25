import type { FC, PropsWithChildren } from 'react'

import styles from './AdmissionDetails.module.scss'

interface Props {
  readonly id: string
  readonly title: string
}

/** Content that opens on a click on its title */
export const AdmissionDetails: FC<PropsWithChildren<Props>> = ({
  id,
  title,
  children,
}) => (
  <>
    <button
      type="button"
      className={styles.root}
      aria-expanded={false}
      aria-controls={id}
      data-admission-details
    >
      <span className={styles.label}>{title}</span>
    </button>
    <div id={id} className={styles.content} hidden data-shown-without-script>
      {children}
    </div>
  </>
)
