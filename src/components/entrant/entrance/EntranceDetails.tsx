import type { FC, PropsWithChildren } from 'react'

import styles from './EntranceDetails.module.scss'

interface Props {
  readonly id: string
  readonly title: string
}

/** Content that opens on a click on its title */
export const EntranceDetails: FC<PropsWithChildren<Props>> = ({
  id,
  title,
  children,
}) => (
  <>
    <button
      type="button"
      className={styles.toggle}
      aria-expanded={false}
      aria-controls={id}
      data-entrance-details
    >
      <span className={styles.label}>{title}</span>
    </button>
    <div id={id} hidden data-shown-without-script>
      {children}
    </div>
  </>
)
