import type { FC, PropsWithChildren } from 'react'

import styles from './EntranceDetails.module.scss'

interface Props {
  readonly id: string
  readonly title: string
  readonly contentClassName?: string
}

/** Content that opens on a click on its title */
export const EntranceDetails: FC<PropsWithChildren<Props>> = ({
  id,
  title,
  contentClassName,
  children,
}) => (
  <>
    <a className={`divslide3 ${styles.toggle}`} href="#" data-rel3={`#${id}`}>
      {title}
    </a>
    <div id={id} className={contentClassName} style={{ display: 'none' }}>
      {children}
    </div>
  </>
)
