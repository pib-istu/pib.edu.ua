import clsx from 'clsx'
import type { FC } from 'react'

import styles from './ActionLink.module.scss'

interface Props {
  readonly variant: 'compact' | 'split' | 'splitOffset' | 'wide' | 'wideBacked'
  readonly href: string
  readonly children: string
  readonly title?: string
  readonly className?: string
}

export const ActionLink: FC<Props> = ({
  variant,
  href,
  children,
  title,
  className,
}) => (
  <a
    className={clsx(styles.root, styles[variant], className)}
    href={href}
    title={title}
    aria-label={title}
  >
    <span className={styles.face}>
      {children}
      {variant === 'compact' && (
        <span aria-hidden="true" className={styles.chevron}>
          &nbsp;»
        </span>
      )}
      {(variant === 'split' || variant === 'splitOffset') && (
        <span aria-hidden="true" className={styles.arrow}>
          &gt;
        </span>
      )}
    </span>
  </a>
)
