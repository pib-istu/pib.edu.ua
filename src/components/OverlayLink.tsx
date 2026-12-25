import type { FC } from 'react'

import styles from './OverlayLink.module.scss'

interface Props {
  readonly href: string
  readonly title: string
  readonly description?: string
  readonly icon: 'reasons' | 'student' | 'certificates' | 'faq' | 'call'
  readonly size: 'small' | 'medium' | 'large'
  /** Position of the item in its list */
  readonly className?: string
}

/** A list item with a big link */
export const OverlayLink: FC<Props> = ({
  href,
  title,
  description,
  icon,
  size,
  className = '',
}) => (
  <li className={`${styles.root} ${className}`}>
    <a
      href={href}
      className={`${styles.link} ${styles[size]} ${styles[icon]} ${description ? '' : styles.isSingleLine}`}
    >
      <span className={styles.title}>{title}</span>
      {description && (
        <>
          <br />
          <span className={styles.description}>{description}</span>
        </>
      )}
    </a>
  </li>
)
