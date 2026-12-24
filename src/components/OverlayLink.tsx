import type { FC } from 'react'

import styles from './OverlayLink.module.scss'

interface Props {
  readonly href: string
  readonly title: string
  readonly description?: string
  /** Position of the item in its list */
  readonly className?: string
  /** Size and icon */
  readonly linkClassName?: string
}

/** A list item with a big link */
export const OverlayLink: FC<Props> = ({
  href,
  title,
  description,
  className = '',
  linkClassName = '',
}) => (
  <li className={`${styles.root} ${className}`}>
    <a href={href} className={`${styles.link} ${linkClassName}`}>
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
