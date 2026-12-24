import type { FC } from 'react'

import styles from './ActionLink.module.scss'

interface Props {
  readonly variant: 'compact' | 'split' | 'wide'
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
      {children}
      {variant === 'compact' && <span aria-hidden="true">&nbsp;»</span>}
      {variant === 'split' && (
        <span aria-hidden="true" className={styles.arrow}>
          &gt;
        </span>
      )}
    </span>
  </a>
)

export const ApplyLink = () => (
  <ActionLink variant="wide" href="/entrant/apply" className="button-apply">
    Подати заявку на вступ
  </ActionLink>
)
