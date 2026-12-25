import type { FC } from 'react'

import styles from './ActionLink.module.scss'

interface Props {
  /** `large` fills the width of its parent and grows with the parent's font size */
  readonly variant: 'compact' | 'split' | 'wide' | 'large'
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
  className = '',
}) => (
  <a
    className={`${styles.root} ${styles[variant]} ${className}`}
    href={href}
    title={title}
    aria-label={title}
  >
    <span className={styles.face}>
      <span className={styles.label}>{children}</span>
      {variant === 'compact' && (
        <span aria-hidden="true" className={styles.chevron}>
          &nbsp;»
        </span>
      )}
      {variant === 'split' && (
        <span aria-hidden="true" className={styles.arrow}>
          &gt;
        </span>
      )}
    </span>
  </a>
)
