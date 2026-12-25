import type { FC, PropsWithChildren } from 'react'

import styles from './AdmissionSection.module.scss'

interface Props {
  readonly id: string
}

/** Steps for one kind of entrants. Hidden until they choose it in `AdmissionChoices` */
export const AdmissionSection: FC<PropsWithChildren<Props>> = ({
  id,
  children,
}) => (
  <div id={id} className={styles.root} hidden data-shown-without-script>
    <ul>{children}</ul>
  </div>
)
