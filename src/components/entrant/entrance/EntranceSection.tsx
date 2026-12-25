import type { FC, PropsWithChildren } from 'react'

import styles from './EntranceSection.module.scss'

interface Props {
  readonly id: string
}

/** Steps for one kind of entrants. Hidden until they choose it in `EntranceChoices` */
export const EntranceSection: FC<PropsWithChildren<Props>> = ({
  id,
  children,
}) => (
  <div
    id={id}
    className={`toggleDiv2 ${styles.root}`}
    style={{ display: 'none' }}
  >
    <ul>{children}</ul>
  </div>
)
