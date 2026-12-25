import type { FC, PropsWithChildren, ReactNode } from 'react'

import styles from './Course.module.scss'

interface Props {
  /** What `name` is */
  readonly label?: string
  readonly name: ReactNode
  readonly imageSrc: string
}

/** Content of a course page */
export const Course: FC<PropsWithChildren<Props>> = ({
  label = 'напрям:',
  name,
  imageSrc,
  children,
}) => (
  <div className={styles.root}>
    <ul className={styles.field}>
      <li className={styles.label}>{label}</li>
      <li className={styles.name}>{name}</li>
    </ul>
    <div className={styles.picture}>
      <img className={styles.image} src={imageSrc} alt="" />
    </div>
    {children}
  </div>
)
