import type { FC, PropsWithChildren } from 'react'
import clsx from 'clsx'

import styles from './InstituteCard.module.scss'

interface Props {
  readonly variant: 'about' | 'college' | 'military'
  readonly className: string
}

const InstituteCard: FC<PropsWithChildren<Props>> = ({
  variant,
  className,
  children,
}) => (
  <li className={clsx(className, styles.root, styles[variant])}>{children}</li>
)

export default InstituteCard
