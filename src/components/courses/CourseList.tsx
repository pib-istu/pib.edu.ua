import type { FC, PropsWithChildren } from 'react'

import styles from './CourseList.module.scss'

export const CourseList: FC<PropsWithChildren> = ({ children }) => (
  <ul className={styles.root}>{children}</ul>
)

interface CourseLinkProps {
  readonly href: string
  readonly code: string
  readonly title: string
}

export const CourseLink: FC<PropsWithChildren<CourseLinkProps>> = ({
  href,
  code,
  title,
  children,
}) => (
  <li>
    <a href={href} className={styles.link}>
      <span className={styles.title}>
        <span className={styles.code}>{`${code} `}</span>
        <span className={styles.nameWrapper}>
          <span className={styles.name}>{title}</span>
        </span>
      </span>
      <span className={styles.description}>
        <p>{children}</p>
        <span className={styles.more}>Дізнатися більше</span>
      </span>
    </a>
  </li>
)
