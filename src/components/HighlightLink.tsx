import type { FC, PropsWithChildren } from 'react'

import styles from './HighlightLink.module.scss'

interface Props {
  readonly href: string
}

/** The main link of a page. Opens in a new tab */
export const HighlightLink: FC<PropsWithChildren<Props>> = ({
  href,
  children,
}) => (
  <a href={href} className={styles.root} target="_blank">
    {children}
  </a>
)
