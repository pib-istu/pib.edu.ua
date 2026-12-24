import type { FC, PropsWithChildren } from 'react'

import styles from './CoursesSection.module.scss'

interface Props {
  readonly title: string
}

/** Courses as a part of a page. Links to `#courses` lead here */
export const CoursesSection: FC<PropsWithChildren<Props>> = ({
  title,
  children,
}) => (
  <div id="courses" className={styles.root}>
    <h1 className={styles.title}>{title}</h1>
    <div className={styles.content}>{children}</div>
  </div>
)
