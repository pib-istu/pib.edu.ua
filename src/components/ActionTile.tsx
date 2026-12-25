import type { FC } from 'react'

import styles from './ActionTile.module.scss'

interface Props {
  readonly href: string
  readonly title: string
  readonly description?: string
  readonly icon: 'reasons' | 'student' | 'certificates' | 'faq' | 'call'
  readonly size: 'small' | 'medium' | 'large'
}

/** A list item with a big link */
export const ActionTile: FC<Props> = ({
  href,
  title,
  description,
  icon,
  size,
}) => (
  <li className={styles.root}>
    <a href={href} className={`${styles.link} ${styles[size]} ${styles[icon]}`}>
      <span className={styles.title}>{title}</span>
      {description && <span className={styles.description}>{description}</span>}
    </a>
  </li>
)
